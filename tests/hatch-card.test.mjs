// Tests against the built hatch-card.js in jsdom, with a fake hass.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test, after } from "node:test";

const require = createRequire(import.meta.url);
const { JSDOM } = require("jsdom");
const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://localhost/" });
for (const key of ["window", "document", "customElements", "HTMLElement", "Element", "Node", "CustomEvent", "Event", "Document", "CSSStyleSheet", "ShadowRoot", "navigator", "history"]) {
  try { globalThis[key] = dom.window[key]; } catch (_) {}
}
const warns = [];
const origWarn = console.warn;
console.warn = (...a) => { warns.push(a.map(String).join(" ")); };
console.info = () => {};
customElements.define("ha-form", class extends dom.window.HTMLElement {});
await import("../hatch-card.js");
after(() => { console.warn = origWarn; dom.window.close(); });

const LIST = "sensor.simple_timer_card_timers";
const MP = "media_player.dean_s_hatch_media_player";
const LIGHT = "light.dean_s_hatch_light";
const flush = () => new Promise((r) => setTimeout(r, 0));

const SOUNDS = ["Birds", "BrownNoise", "Crickets", "RockABye", "TimeForBed.BedtimeBirdCalls", "TimeForBed.CountdownToBedtime", "TimeToRise.Crickets", "TimeToRise.MorningBirdcalls", "White Noise", "WhiteNoise", "TimeForBed.IfYoureSleepyAndYouKnowIt"];

function makeCard(config = {}, { companion = true, states = {}, mp = {} } = {}) {
  const card = document.createElement("hatch-card");
  card.setConfig({ media_player_entity: MP, light_entity: LIGHT, ...config });
  const subs = [];
  const calls = [];
  card.hass = {
    connection: {
      subscribeMessage(callback, message) { subs.push({ callback, message }); return Promise.resolve(() => Promise.resolve()); },
      addEventListener() {},
      removeEventListener() {},
    },
    states: {
      ...(companion ? { [LIST]: { state: "1", attributes: { simple_timer_card_api: 1, supported_features: 255 } } } : {}),
      [MP]: { state: "playing", attributes: { friendly_name: "Kid's Hatch Media Player", sound_mode: "BrownNoise", sound_mode_list: SOUNDS, volume_level: 0.25, supported_features: 89092, current_favorite_name: null, ...mp } },
      [LIGHT]: { state: "on", attributes: { friendly_name: "Kid's Hatch Light", brightness: 128, rgb_color: [246, 98, 170] } },
      "timer.hatch_card_test": { state: "idle", attributes: { duration: "0:15:00" } },
      "input_text.dean_hatch_timer": { state: "{}", attributes: {} },
      ...states,
    },
    services: {},
    callService: (...args) => { calls.push(args); return Promise.resolve({}); },
  };
  document.body.appendChild(card);
  return { card, subs, calls };
}

function item(overrides = {}) {
  return { timer_id: "t1", name: "Kid's Hatch", status: "active", created_duration: 900, total_duration: 900, created_at: new Date().toISOString(), remaining: 600, paused_remaining: null, metadata: { source: "hatch-card", media_player: MP }, ...overrides };
}

const text = (card) => card.shadowRoot.textContent.replace(/\s+/g, " ");

test("readable {sound}, {favorite} and the sound icon", async () => {
  const { card } = makeCard({ secondary_info: "{sound} | {favorite} | {volume}%" });
  await card.updateComplete;
  assert.match(text(card), /Brown Noise \| 25%/, "an empty {favorite} takes its separator along");
  assert.equal(card.shadowRoot.querySelector(".shape ha-icon").icon, "mdi:sine-wave");
  const { card: fav } = makeCard({ secondary_info: "{sound} / {favorite}" }, { mp: { current_favorite_name: "Bedtime", sound_mode: "TimeForBed.BedtimeBirdCalls" } });
  await fav.updateComplete;
  assert.match(text(fav), /Bedtime \/ Bedtime/);
  assert.equal(fav.shadowRoot.querySelector(".shape ha-icon").icon, "mdi:weather-night");
  const { card: routine } = makeCard({ secondary_info: "{sound}" }, { mp: { sound_mode: "TimeForBed.BedtimeBirdCalls" } });
  await routine.updateComplete;
  assert.match(text(routine), /Bedtime Birdcalls/);
  card.remove(); fav.remove(); routine.remove();
});

test("sound picker uses readable, grouped names", async () => {
  const { card } = makeCard({ show_sound_control: true });
  await card.updateComplete;
  const select = card.shadowRoot.querySelector("select.sound-select");
  const opts = [...select.querySelectorAll("option")].map((o) => [o.value, o.textContent.trim(), o.parentElement.tagName === "OPTGROUP" ? o.parentElement.label : ""]);
  const byValue = Object.fromEntries(opts.map(([v, l, g]) => [v, `${g}|${l}`]));
  assert.equal(byValue["BrownNoise"], "|Brown Noise");
  assert.equal(byValue["RockABye"], "|Rock-a-Bye");
  assert.equal(byValue["TimeForBed.CountdownToBedtime"], "Time for Bed|Countdown to Bedtime");
  assert.equal(byValue["TimeToRise.Crickets"], "Time to Rise|Crickets");
  assert.equal(byValue["White Noise"], "|White Noise");
  assert.equal(byValue["WhiteNoise"], "|White Noise (WhiteNoise)");
  assert.equal(byValue["TimeForBed.IfYoureSleepyAndYouKnowIt"], "Time for Bed|If You're Sleepy and You Know It");
  assert.equal(select.value, "BrownNoise");
  card.remove();
});

test("grid options in 12-column units", () => {
  const card = document.createElement("hatch-card");
  card.setConfig({ media_player_entity: MP });
  assert.deepEqual(card.getGridOptions(), { rows: 1, min_rows: 1, columns: 12, min_columns: 6 });
  card.setConfig({ media_player_entity: MP, layout: "vertical" });
  assert.deepEqual(card.getGridOptions(), { rows: 3, min_rows: 3, columns: 6, min_columns: 6 });
  card.setConfig({ media_player_entity: MP, layout: "vertical", show_volume_slider: true, volume_presets: [0.2] });
  assert.deepEqual(card.getGridOptions(), { rows: 4, min_rows: 2, columns: 6, min_columns: 6 }, "two-row header plus two control rows");
  card.setConfig({ media_player_entity: MP, show_expand_button: true, show_volume_slider: true });
  assert.deepEqual(card.getGridOptions(), { rows: "auto", columns: 12, min_columns: 6 });
  card.setConfig({ media_player_entity: MP, show_volume_slider: true, volume_presets: [0.2] });
  assert.equal(card.getGridOptions().rows, 3);
  const scenes = (n) => Array.from({ length: n }, (_, i) => ({ name: `S${i}` }));
  card.setConfig({ media_player_entity: MP, show_scenes: true, scenes: scenes(4), scenes_per_row: 2 });
  assert.equal(card.getGridOptions().rows, 3, "two lines of scenes take two grid rows");
  card.setConfig({ media_player_entity: MP, show_scenes: true, scenes: scenes(5) });
  assert.equal(card.getGridOptions().rows, 3, "default 4 per row");
  card.setConfig({ media_player_entity: MP, show_scenes: true, scenes: scenes(3) });
  assert.equal(card.getGridOptions().rows, 2);
  assert.equal(card.getLayoutOptions, undefined);
});

test("auto: integration timer drives the ring, text and controls", async () => {
  const { card, subs, calls } = makeCard({ show_timer: true, timer_entity: "input_text.dean_hatch_timer" });
  await card.updateComplete;
  await flush();
  assert.equal(subs.length, 1);
  assert.deepEqual(subs[0].message, { type: "simple_timer_card/item/subscribe", entity_id: LIST });
  subs[0].callback({ type: "timers", timers: [
    item(),
    item({ timer_id: "other", metadata: { source: "hatch-card", media_player: "media_player.other" }, remaining: 100 }),
    item({ timer_id: "fin", status: "finished", remaining: 0 }),
  ] });
  await card.updateComplete;
  assert.match(text(card), /10:00/);
  assert.ok(card._timerPercent > 60 && card._timerPercent <= 67);
  const buttons = [...card.shadowRoot.querySelectorAll(".timer-buttons button")];
  assert.deepEqual(buttons.map((b) => b.getAttribute("aria-label") || b.textContent.trim()), ["Remove 5m", "Add 5m", "Pause timer", "Cancel"]);
  buttons[1].click();
  buttons[2].click();
  buttons[3].click();
  await flush();
  assert.deepEqual(calls.map((c) => [c[1], c[2]]), [["add_time", { timer_id: "t1", duration: "00:05:00" }], ["pause_timer", { timer_id: "t1" }], ["cancel_timer", { timer_id: "t1" }]]);
  assert.deepEqual(calls[0][3], { entity_id: LIST });
  // A paused timer shows its frozen remaining time and a resume button.
  subs[0].callback({ type: "change", event_type: "paused", timer: item({ status: "paused", paused_remaining: 200, remaining: 200 }) });
  await card.updateComplete;
  assert.match(text(card), /3:20 \(paused\)/);
  assert.ok(card.shadowRoot.querySelector('[aria-label="Resume timer"]'));
  assert.ok(card.shadowRoot.querySelector('[aria-label="Remove 5m"]').disabled, "minus would finish the timer");
  subs[0].callback({ type: "change", event_type: "removed", timer: item() });
  await card.updateComplete;
  assert.deepEqual([...card.shadowRoot.querySelectorAll(".timer-buttons button")].map((b) => b.textContent.trim()), ["15m", "30m", "1h", "2h"]);
  card.remove();
});

test("starting a timer sends name, icon, color, metadata and default end actions", async () => {
  const { card, calls } = makeCard({ show_timer: true, name: "Travel Hatch", timer_presets: [1] });
  await card.updateComplete;
  card.shadowRoot.querySelector(".timer-buttons button").click();
  await flush(); await flush();
  assert.equal(calls.length, 1);
  const [domain, service, data, target] = calls[0];
  assert.equal(`${domain}.${service}`, "simple_timer_card.create_timer");
  assert.deepEqual(target, { entity_id: LIST });
  assert.deepEqual(data, {
    duration: "00:01:00",
    name: "Travel Hatch",
    metadata: { source: "hatch-card", media_player: MP },
    icon: "mdi:sine-wave",
    color: "#f662aa",
    actions: [
      { action: "media_player.media_stop", target: { entity_id: MP } },
      { action: "light.turn_off", target: { entity_id: LIGHT } },
    ],
  });
  card.remove();
});

test("end actions: color, volume, none, and a running timer is replaced", async () => {
  const { card, subs, calls } = makeCard({ show_timer: true, timer_end_actions: ["set_light_color", "turn_off_light", "set_volume", "stop_sound"], timer_end_light_color: "green", timer_end_brightness: 40, timer_end_volume: 10 });
  await card.updateComplete; await flush();
  assert.deepEqual(card._buildTimerEndActions(), [
    { action: "media_player.volume_set", target: { entity_id: MP }, data: { volume_level: 0.1 } },
    { action: "media_player.media_stop", target: { entity_id: MP } },
    { action: "light.turn_on", target: { entity_id: LIGHT }, data: { rgb_color: [92, 210, 157], brightness_pct: 40 } },
  ]);
  subs[0].callback({ type: "timers", timers: [item()] });
  card._setTimer(30);
  await flush(); await flush();
  assert.deepEqual(calls.map((c) => c[1]), ["cancel_timer", "create_timer"]);
  card.setConfig({ ...card._config, timer_end_actions: [] });
  assert.deepEqual(card._buildTimerEndActions(), []);
  card.setConfig({ ...card._config, timer_end_actions: "turn_off_both" });
  assert.equal(card._buildTimerEndActions().length, 2);
  card.remove();
});

test("auto prefers a valid timer helper; no integration falls back", async () => {
  const { card, subs, calls } = makeCard({ show_timer: true, timer_entity: "timer.hatch_card_test" });
  await card.updateComplete; await flush();
  assert.equal(card._timerMode(), "entity");
  assert.equal(subs.length, 0);
  card._setTimer(15);
  assert.deepEqual(calls[0].slice(0, 3), ["timer", "start", { entity_id: "timer.hatch_card_test", duration: "00:15:00" }]);
  card.remove();
  const forced = makeCard({ show_timer: true, timer_entity: "timer.hatch_card_test", timer_source: "integration" });
  await forced.card.updateComplete; await flush();
  assert.equal(forced.card._timerMode(), "integration");
  forced.card.remove();
  const none = makeCard({ show_timer: true }, { companion: false });
  await none.card.updateComplete;
  assert.equal(none.card._timerMode(), null);
  assert.equal(none.card.shadowRoot.querySelector(".timer-buttons"), null);
  none.card.remove();
});

test("an invalid timer_entity warns once", async () => {
  warns.length = 0;
  const { card } = makeCard({ show_timer: true, timer_entity: "input_text.dean_hatch_timer" }, { companion: false });
  await card.updateComplete;
  card.hass = { ...card.hass };
  await card.updateComplete;
  const hits = warns.filter((w) => w.includes("input_text.dean_hatch_timer"));
  assert.equal(hits.length, 1, warns.join("\n"));
  card.remove();
});

test("helper timer still shows presets, cancel and the ring", async () => {
  const finishes = new Date(Date.now() + 300000).toISOString();
  const { card } = makeCard({ show_timer: true, timer_entity: "timer.hatch_card_test" }, { states: { "timer.hatch_card_test": { state: "active", attributes: { duration: "0:10:00", finishes_at: finishes, remaining: "0:05:00" } } } });
  card._updateTimer();
  await card.updateComplete;
  assert.match(text(card), /5:00/);
  assert.deepEqual([...card.shadowRoot.querySelectorAll(".timer-buttons button")].map((b) => b.textContent.trim()), ["15m", "30m", "1h", "2h", "Cancel"]);
  card.remove();
});

test("editor renders and drops old options on save", async () => {
  const { card } = makeCard();
  const editor = document.createElement("hatch-card-editor");
  editor.hass = card.hass;
  editor.setConfig({ type: "custom:hatch-card", media_player_entity: MP, light_entity: LIGHT, timer_entity: "input_text.dean_hatch_timer", timer_action_turn_off_light: false, timer_action_light_color: [1, 2, 3], sync_hatch_timer: true, show_timer: true });
  document.body.appendChild(editor);
  await editor.updateComplete;
  const t = editor.shadowRoot.textContent.replace(/\s+/g, " ");
  assert.match(t, /These old options do nothing and are removed when you save: timer_action_turn_off_light, timer_action_light_color, sync_hatch_timer, timer_entity/);
  assert.match(t, /not a timer helper/);
  const events = [];
  editor.addEventListener("config-changed", (e) => events.push(e.detail.config));
  const forms = [...editor.shadowRoot.querySelectorAll("ha-form")];
  const layoutForm = forms.find((f) => f.schema?.[0]?.name === "layout");
  layoutForm.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { layout: "vertical", background_mode: "full" } } }));
  assert.deepEqual(events.at(-1), { type: "custom:hatch-card", media_player_entity: MP, light_entity: LIGHT, show_timer: true, layout: "vertical" });
  const endForm = forms.find((f) => f.schema?.[0]?.name === "timer_end_actions");
  assert.ok(endForm, "end actions shown with the integration installed");
  endForm.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { timer_end_actions: ["stop_sound", "turn_off_light"], timer_step: 5 } } }));
  assert.equal(events.at(-1).timer_end_actions, undefined, "default end actions stay out of YAML");
  endForm.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { timer_end_actions: ["set_light_color"], timer_step: 10 } } }));
  assert.deepEqual(events.at(-1).timer_end_actions, ["set_light_color"]);
  assert.equal(events.at(-1).timer_step, 10);
  for (const el of editor.shadowRoot.querySelectorAll("*")) assert.ok(!el.tagName.startsWith("MWC-"), el.tagName);
  editor.remove(); card.remove();
});

test("editor without the integration recommends it", async () => {
  const { card } = makeCard({}, { companion: false });
  const editor = document.createElement("hatch-card-editor");
  editor.hass = card.hass;
  editor.setConfig({ type: "custom:hatch-card", media_player_entity: MP });
  document.body.appendChild(editor);
  await editor.updateComplete;
  const link = editor.shadowRoot.querySelector('a[href="https://github.com/eyalgal/simple-timer-card-integration"]');
  assert.ok(link);
  assert.equal([...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => f.schema?.[0]?.name === "timer_end_actions"), undefined);
  editor.remove(); card.remove();
});

test("sound_entity: a select drives the picker, {sound}, the icon and scenes", async () => {
  const SEL = "select.hatch_stock_sound";
  const { card, calls } = makeCard(
    { sound_entity: SEL, show_sound_control: true, secondary_info: "{sound} · {volume}%", show_scenes: true, scenes: [{ name: "Rain", sound_mode: "Rain" }] },
    { states: { [SEL]: { state: "Pink Noise", attributes: { options: ["None", "Pink Noise", "Rain", "Rockabye"] } } }, mp: { sound_mode_list: undefined, sound_mode: undefined } },
  );
  await card.updateComplete;
  assert.match(text(card), /Pink Noise · 25%/);
  assert.equal(card.shadowRoot.querySelector(".shape ha-icon").icon, "mdi:waveform");
  const select = card.shadowRoot.querySelector("select.sound-select");
  assert.deepEqual([...select.options].map((o) => o.textContent.trim()), ["No sound", "Pink Noise", "Rain", "Rockabye"]);
  select.value = "Rain";
  select.dispatchEvent(new Event("change"));
  assert.deepEqual(calls.at(-1).slice(0, 3), ["select", "select_option", { entity_id: SEL, option: "Rain" }]);
  card.shadowRoot.querySelector(".scene-buttons button").click();
  assert.deepEqual(calls.at(-1).slice(0, 3), ["select", "select_option", { entity_id: SEL, option: "Rain" }]);
  card.remove();
});

test("speakers without sound modes use their sources", async () => {
  const { card, calls } = makeCard(
    { light_entity: undefined, show_sound_control: true, secondary_info: "{sound}" },
    { mp: { sound_mode_list: undefined, sound_mode: undefined, source_list: ["TV", "iHeartRadio"], source: "TV" } },
  );
  await card.updateComplete;
  const select = card.shadowRoot.querySelector("select.sound-select");
  assert.deepEqual([...select.options].map((o) => o.textContent.trim()), ["TV", "iHeartRadio"], "source names stay as they are");
  assert.match(text(card), /TV/);
  select.value = "iHeartRadio";
  select.dispatchEvent(new Event("change"));
  assert.deepEqual(calls.at(-1).slice(0, 3), ["media_player", "select_source", { entity_id: MP, source: "iHeartRadio" }]);
  card.remove();
});

test("light effects: picker, service call and a grid row", async () => {
  const states = { [LIGHT]: { state: "on", attributes: { friendly_name: "Kid's Hatch Light", brightness: 128, rgb_color: [246, 98, 170], effect_list: ["None", "Rainbow", "Candle"], effect: "None" } } };
  const { card, calls } = makeCard({ show_effect_control: true }, { states });
  await card.updateComplete;
  const select = [...card.shadowRoot.querySelectorAll("select")].find((s) => s.getAttribute("aria-label") === "Light effect");
  assert.ok(select);
  assert.deepEqual([...select.options].map((o) => o.value), ["None", "Rainbow", "Candle"]);
  select.value = "Candle";
  select.dispatchEvent(new Event("change"));
  assert.deepEqual(calls.at(-1).slice(0, 3), ["light", "turn_on", { entity_id: LIGHT, effect: "Candle" }]);
  assert.equal(card.getGridOptions().rows, 2);
  card.remove();
  const off = makeCard({}, { states });
  await off.card.updateComplete;
  assert.equal([...off.card.shadowRoot.querySelectorAll("select")].length, 0, "hidden unless show_effect_control");
  off.card.remove();
});

test("scenes send their sound even when it is already selected", async () => {
  const { card, calls } = makeCard({ show_scenes: true, scenes: [{ name: "Brown", sound_mode: "BrownNoise" }] });
  await card.updateComplete;
  card.shadowRoot.querySelector(".scene-buttons button").click();
  assert.deepEqual(calls.at(-1).slice(0, 3), ["media_player", "select_sound_mode", { entity_id: MP, sound_mode: "BrownNoise" }]);
  card.remove();
});

test("card picker preview picks a Hatch with its light and sound select", () => {
  const Card = customElements.get("hatch-card");
  const hass = {
    states: {
      "media_player.kitchen": { state: "idle", attributes: {} },
      "media_player.hatch_abc_speaker": { state: "idle", attributes: {} },
      "light.hatch_abc_clock_display": { state: "on", attributes: {} },
      "light.hatch_abc_night_light": { state: "on", attributes: {} },
      "select.hatch_abc_stock_sound": { state: "None", attributes: { options: ["None"] } },
    },
    entities: {
      "media_player.hatch_abc_speaker": { platform: "esphome", device_id: "d1" },
      "light.hatch_abc_clock_display": { platform: "esphome", device_id: "d1" },
      "light.hatch_abc_night_light": { platform: "esphome", device_id: "d1" },
      "select.hatch_abc_stock_sound": { platform: "esphome", device_id: "d1" },
    },
  };
  assert.deepEqual(Card.getStubConfig(hass), {
    type: "custom:hatch-card",
    media_player_entity: "media_player.hatch_abc_speaker",
    light_entity: "light.hatch_abc_night_light",
    sound_entity: "select.hatch_abc_stock_sound",
  });
  assert.deepEqual(Card.getStubConfig({ states: {} }), { type: "custom:hatch-card", media_player_entity: "" });
});

test("two empty placeholders at the start leave no stray separator", async () => {
  const { card } = makeCard({ light_entity: undefined, secondary_info: "{favorite} · {brightness}% · {volume}%" });
  await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector(".secondary-info").textContent.trim(), "25%");
  card.remove();
});

test("pickers follow changes made elsewhere after the user picked", async () => {
  const SEL = "select.hatch_stock_sound";
  const sel = (state) => ({ [SEL]: { state, attributes: { options: ["None", "Rain", "Ocean"] } } });
  const { card } = makeCard({ sound_entity: SEL, show_sound_control: true }, { states: sel("Rain") });
  await card.updateComplete;
  const select = card.shadowRoot.querySelector("select.sound-select");
  select.value = "Ocean";
  select.dispatchEvent(new Event("change"));
  for (const state of ["Ocean", "Rain", "Ocean", "Rain"]) {
    card.hass = { ...card.hass, states: { ...card.hass.states, ...sel(state) } };
    await card.updateComplete;
    assert.equal(card.shadowRoot.querySelector("select.sound-select").value, state);
  }
  card.remove();
});
