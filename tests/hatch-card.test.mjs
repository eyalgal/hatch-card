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

// A Hatch on the ESPHome firmware (redi2001/hatch-rest-esphome): its entities,
// and the response-only actions hatch_items (the lists, in pieces) and
// hatch_request (one request of the Hatch's page).
const FW = {
  mp: "media_player.nursery_hatch_speaker",
  light: "light.nursery_hatch_night_light",
  next: "sensor.nursery_hatch_next_schedule",
  nextName: "sensor.nursery_hatch_next_schedule_name",
  off: "sensor.nursery_hatch_turns_off",
  fav: "sensor.nursery_hatch_current_favorite",
  snooze: "sensor.nursery_hatch_alarm_snooze",
  snoozed: "sensor.nursery_hatch_alarm_snoozed_for",
  start: "button.nursery_hatch_start_next_schedule",
  skip: "button.nursery_hatch_skip_next_schedule",
};
const LISTS = {
  rev: 12,
  room: 7,
  step_events: true,
  ring: [
    { used: true, name: "Brown noise", on: false, rgbw: [0, 0, 0, 255], b: 30, effect: "none", uri: "hatch-library:///Downloaded/RIOT_BrownNoise.wav", vol: 30, clock: 0, loop: true,
      plan: { child_lock: false, wake_alarm: false, wait_if_playing: false, snooze_minutes: 0, timing: { end: 1, seconds: 1800, tap: 0, fade_seconds: 1 }, extra: [] } },
    { used: true, name: "Bedtime", on: true, rgbw: [255, 60, 0, 0], b: 10, effect: "none", uri: "hatch-library:///Sleep_Sounds/Ocean.wav", vol: 25, clock: 0, loop: true },
    { used: false },
  ],
  scheds: [
    { i: 1, h: 19, m: 0, days: 127, minutes: 120, enabled: true, slot: 8, fade_in: 0, fade_out: 0, sound_in: 0, once: false, sunrise: false, skip: 0,
      name: "Bedtime", on: true, rgbw: [255, 60, 0, 0], b: 10, effect: "none", uri: "hatch-library:///Sleep_Sounds/Ocean.wav", vol: 25, clock: 0, loop: true },
    { i: 0, h: 6, m: 30, days: 62, minutes: 30, enabled: true, slot: 9, fade_in: 10, fade_out: 0, sound_in: 5, once: false, sunrise: true, skip: 0,
      name: "Wake up", on: true, rgbw: [0, 255, 0, 0], b: 5, effect: "none", uri: "hatch-library:///Sleep_Sounds/Ocean.wav", vol: 20, clock: 0, loop: true,
      plan: { child_lock: false, wake_alarm: true, wait_if_playing: false, snooze_minutes: 9, timing: { end: 0, seconds: 0, tap: 2, fade_seconds: 1 }, extra: [] } },
  ],
  sched_room: true,
};

function makeFirmwareCard(config = {}, { states = {}, companion = false, reply } = {}) {
  const card = document.createElement("hatch-card");
  card.setConfig({ media_player_entity: FW.mp, light_entity: FW.light, ...config });
  const requests = [];
  const calls = [];
  const text = JSON.stringify(LISTS);
  const entities = {};
  for (const id of Object.values(FW)) entities[id] = { entity_id: id, device_id: "dev1", platform: "esphome" };
  entities["sensor.other_next_schedule"] = { entity_id: "sensor.other_next_schedule", device_id: "dev2", platform: "esphome" };
  card.hass = {
    connection: { subscribeMessage: () => Promise.resolve(() => {}), addEventListener() {}, removeEventListener() {} },
    locale: { language: "en", time_format: "12", time_zone: "local" },
    entities,
    devices: { dev1: { id: "dev1", name: "Nursery Hatch" } },
    services: { esphome: { hatch_a1b2c3_hatch_items: {}, hatch_a1b2c3_hatch_request: {}, garage_door_open: {} } },
    states: {
      ...(companion ? { [LIST]: { state: "0", attributes: { simple_timer_card_api: 1 } } } : {}),
      [FW.mp]: { state: "playing", attributes: { friendly_name: "Nursery Hatch Speaker", volume_level: 0.3, supported_features: 4127295 } },
      [FW.light]: { state: "on", attributes: { friendly_name: "Nursery Hatch Night Light", brightness: 128, rgb_color: [255, 60, 0] } },
      [FW.next]: { state: new Date(Date.now() + 3 * 3600e3 + 60e3).toISOString(), attributes: {} },
      [FW.nextName]: { state: "Bedtime", attributes: {} },
      [FW.off]: { state: "unknown", attributes: {} },
      [FW.fav]: { state: "1", attributes: {} },
      [FW.snooze]: { state: "0", attributes: {} },
      [FW.snoozed]: { state: "0", attributes: {} },
      [FW.start]: { state: "unknown", attributes: {} },
      [FW.skip]: { state: "unknown", attributes: {} },
      ...states,
    },
    callService: (...args) => { calls.push(args); return Promise.resolve({}); },
    callWS: async (msg) => {
      assert.equal(msg.type, "call_service");
      assert.equal(msg.domain, "esphome");
      assert.equal(msg.return_response, true);
      if (msg.service === "hatch_a1b2c3_hatch_items") {
        const offset = msg.service_data.offset;
        if (offset === -1) return { response: { status: 200, rev: LISTS.rev, data: "", next: -1 } };
        const piece = text.slice(offset, offset + 150);
        const next = offset + 150 < text.length ? offset + 150 : -1;
        return { response: { status: 200, rev: LISTS.rev, total: text.length, offset, next, data: piece } };
      }
      assert.equal(msg.service, "hatch_a1b2c3_hatch_request");
      const body = JSON.parse(msg.service_data.body);
      requests.push(body);
      const answer = reply ? reply(body) : { status: 200, body: JSON.stringify({ ok: true, rev: 13 }) };
      return { response: answer };
    },
  };
  document.body.appendChild(card);
  return { card, requests, calls };
}

const settle = async (card) => { for (let i = 0; i < 6; i++) { await flush(); await card.updateComplete; } };

test("ESPHome Hatch: next schedule row, skip, start and placeholders", async () => {
  const soon = new Date(Date.now() + 25 * 60e3 + 30e3).toISOString();
  const { card, calls } = makeFirmwareCard(
    { show_schedule: true, secondary_info: "{next_schedule} · {turns_off}" },
    { states: { [FW.off]: { state: soon, attributes: {} } } },
  );
  await settle(card);
  const row = card.shadowRoot.querySelector(".hf-schedule");
  assert.ok(row, "the schedule row shows");
  assert.equal(row.querySelector(".hf-schedule-title").textContent.trim(), "Bedtime");
  assert.match(row.querySelector(".hf-schedule-sub").textContent, /in 3h 1m$/);
  const sec = card.shadowRoot.querySelector(".secondary-info").textContent;
  assert.match(sec, /^Bedtime (tomorrow )?\d{1,2}:\d{2}\s?[AP]M · (tomorrow )?\d{1,2}:\d{2}\s?[AP]M/, "{next_schedule} and {turns_off}, with tomorrow after midnight");
  const [skip, start, edit] = row.querySelectorAll("button");
  assert.equal(skip.getAttribute("aria-label"), "Skip next time");
  assert.equal(start.disabled, false, "due within six hours");
  assert.equal(edit.getAttribute("aria-label"), "Edit schedules");
  skip.click();
  start.click();
  assert.deepEqual(calls.slice(-2), [["button", "press", { entity_id: FW.skip }], ["button", "press", { entity_id: FW.start }]]);
  assert.equal(card.getGridOptions().rows, 2, "the row takes a grid row");
  card.hass = { ...card.hass, states: { ...card.hass.states, [FW.next]: { state: new Date(Date.now() + 8 * 3600e3).toISOString(), attributes: {} } } };
  await card.updateComplete;
  assert.equal(card.shadowRoot.querySelectorAll(".hf-schedule button")[1].disabled, true, "Start now only within six hours");
  card.remove();
});

test("ESPHome Hatch: favorites row reads the ring in pieces and plays one", async () => {
  const { card, requests } = makeFirmwareCard({ show_favorites: true });
  await settle(card);
  const chips = [...card.shadowRoot.querySelectorAll(".hf-chip")];
  assert.deepEqual(chips.map((c) => c.textContent.trim()), ["Brown noise", "Bedtime"], "empty places are left out");
  assert.ok(chips[1].classList.contains("active"), "Current Favorite is marked");
  chips[0].click();
  await flush();
  assert.deepEqual(requests.at(-1), { op: "play", i: 0 });
  card.remove();
});

test("ESPHome Hatch: the Hatch's own timer and Turns Off on the ring", async () => {
  const { card, requests } = makeFirmwareCard({ show_timer: true });
  await settle(card);
  assert.equal(card._timerMode(), "device", "auto falls back to the Hatch's timer");
  const presets = [...card.shadowRoot.querySelectorAll(".timer-buttons button")];
  presets[0].click();
  await flush();
  assert.deepEqual(requests.at(-1), { op: "timer", minutes: 15 });
  const end = new Date(Date.now() + 15 * 60e3).toISOString();
  card.hass = { ...card.hass, states: { ...card.hass.states, [FW.off]: { state: end, attributes: {}, last_changed: new Date().toISOString() } } };
  card._updateTimer();
  await card.updateComplete;
  assert.ok(card._timerPercent > 95, "a full ring for a timer just set");
  assert.match(card.shadowRoot.querySelector(".secondary-info").textContent, /1[45]:\d\d/);
  const labels = [...card.shadowRoot.querySelectorAll(".timer-buttons button")].map((b) => b.textContent.trim());
  assert.deepEqual(labels, ["−5m", "+5m", "Cancel"], "no pause on the Hatch's timer");
  card.shadowRoot.querySelectorAll(".timer-buttons button")[1].click();
  card.shadowRoot.querySelectorAll(".timer-buttons button")[2].click();
  await flush();
  assert.deepEqual(requests.slice(-2), [{ op: "timer", minutes: 20 }, { op: "timer", minutes: 0 }]);
  card.remove();

  // With the integration as the timer, a schedule's end still shows on the ring, but it isn't the card's to cancel.
  const { card: other } = makeFirmwareCard({ show_timer: true }, { companion: true, states: { [FW.off]: { state: end, attributes: {} } } });
  await settle(other);
  assert.equal(other._timerMode(), "integration");
  assert.ok(other._timerPercent > 0, "Turns Off shows on the ring");
  const otherLabels = [...other.shadowRoot.querySelectorAll(".timer-buttons button")].map((b) => b.textContent.trim());
  assert.ok(!otherLabels.includes("Cancel"), "no Cancel for a schedule's end");
  other.remove();
});

test("ESPHome Hatch: snooze and stop while a wake-up alarm is on", async () => {
  const { card, requests } = makeFirmwareCard({ show_schedule: true }, { states: { [FW.snooze]: { state: "9", attributes: {} } } });
  await settle(card);
  const row = card.shadowRoot.querySelector(".hf-schedule");
  assert.equal(row.querySelector(".hf-schedule-title").textContent.trim(), "Wake-up alarm");
  const [snooze, stop] = row.querySelectorAll("button");
  assert.equal(snooze.textContent.trim(), "Snooze 9m");
  snooze.click();
  stop.click();
  await flush();
  assert.deepEqual(requests.slice(-2), [{ op: "snooze" }, { op: "off" }]);
  card.remove();
});

test("ESPHome Hatch: edit, skip, switch, add and delete schedules", async () => {
  let conflict = false;
  const { card, requests } = makeFirmwareCard({ show_schedule: true }, {
    reply: (body) => (conflict && body.op === "sched_save"
      ? { status: 409, body: JSON.stringify({ ok: false, error: "This changed on the Hatch; look again", rev: 14 }) }
      : { status: 200, body: JSON.stringify({ ok: true, rev: 13 }) }),
  });
  await settle(card);
  card.shadowRoot.querySelector('.hf-schedule button[aria-label="Edit schedules"]').click();
  await settle(card);
  const dialog = card.shadowRoot.querySelector("dialog.hf-dialog");
  assert.ok(dialog && !dialog.closest("ha-card"), "the dialog is outside ha-card");
  const times = [...dialog.querySelectorAll(".hf-sched-time")].map((e) => e.textContent.trim());
  assert.deepEqual(times, ["6:30 AM", "7:00 PM"], "soonest in the day first");
  assert.match(dialog.querySelector(".hf-sched-sub").textContent, /Wake up · Weekdays · 30m · Alarm/);

  // Switch one off.
  const sw = dialog.querySelectorAll("ha-switch")[1];
  sw.checked = false;
  sw.dispatchEvent(new Event("change"));
  await settle(card);
  assert.deepEqual(requests.at(-1), { op: "sched_on", i: 1, on: false, rev: 12 });

  // Change the wake-up's time, days and volume, and skip its next start.
  card.shadowRoot.querySelectorAll(".hf-sched-main")[0].click();
  await card.updateComplete;
  const form = () => card.shadowRoot.querySelector(".hf-form");
  const time = form().querySelector('input[type="time"]');
  time.value = "07:15";
  time.dispatchEvent(new Event("change"));
  await card.updateComplete;
  form().querySelector('.hf-days button[aria-label="Saturday"]').click();
  await card.updateComplete;
  const volume = form().querySelector('input[aria-label="Volume"]');
  volume.value = "15";
  volume.dispatchEvent(new Event("input"));
  await card.updateComplete;
  const skipBox = [...form().querySelectorAll('input[type="checkbox"]')].at(-1);
  skipBox.checked = true;
  skipBox.dispatchEvent(new Event("change"));
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  const [save, skip] = requests.slice(-2);
  assert.deepEqual(save, {
    op: "sched_save", rev: 12, i: 0, name: "Wake up", h: 7, m: 15, days: 126, minutes: 30, enabled: true,
    fade_in: 10, fade_out: 0, sound_in: 5, once: false, sunrise: true,
    step: { on: true, effect: "none", uri: "hatch-library:///Sleep_Sounds/Ocean.wav", vol: 15, clock: 0, loop: true, rgbw: [0, 255, 0, 0], b: 5 },
    plan: { ...LISTS.scheds[1].plan, step_events: true },
  }, "the whole schedule is sent back, with the alarm plan as it was and step events acknowledged");
  assert.deepEqual(skip, { op: "sched_skip", i: 0, times: 1, rev: 13 }, "the skip uses the revision of the save");

  // A schedule that already skips keeps skipping when its time changes.
  card._hfEdit({ ...LISTS.scheds[0], skip: 1 });
  await card.updateComplete;
  const later = form().querySelector('input[type="time"]');
  later.value = "19:30";
  later.dispatchEvent(new Event("change"));
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  assert.deepEqual(requests.slice(-2).map((r) => r.op), ["sched_save", "sched_skip"], "the skip is set again");
  assert.match(card.shadowRoot.querySelector(".hf-message").textContent, /Saved/);

  // A new schedule plays the first favorite.
  card.shadowRoot.querySelector(".hf-actions button").click();
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  const created = requests.at(-1);
  assert.equal(created.op, "sched_save");
  assert.equal(created.i, undefined, "no number for a new schedule");
  assert.equal(created.name, "Brown noise");
  assert.deepEqual(created.step, { on: false, effect: "none", uri: LISTS.ring[0].uri, vol: 30, clock: 0, loop: true });
  assert.deepEqual(created.plan, { ...LISTS.ring[0].plan, step_events: true });

  // A conflict reloads the lists and goes back to them.
  conflict = true;
  card.shadowRoot.querySelectorAll(".hf-sched-main")[1].click();
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  assert.equal(form(), null, "back to the list");
  assert.match(card.shadowRoot.querySelector(".hf-message.error").textContent, /changed on the Hatch/);
  conflict = false;

  // A form sends the revision it was opened with.
  card.shadowRoot.querySelectorAll(".hf-sched-main")[1].click();
  await card.updateComplete;
  card._hfLists = { ...card._hfLists, rev: 99 };
  await card.updateComplete;

  // Delete takes two taps.
  const del = () => form().querySelector(".hf-actions .danger");
  del().click();
  await card.updateComplete;
  assert.equal(del().textContent.trim(), "Tap again to delete");
  assert.notEqual(requests.at(-1).op, "sched_delete");
  del().click();
  await settle(card);
  assert.deepEqual(requests.at(-1), { op: "sched_delete", i: 1, rev: 12 });
  card.remove();
});

test("ESPHome Hatch: edit, move, add and delete favorites; play a schedule now", async () => {
  const { card, requests } = makeFirmwareCard({ show_favorites: true, show_schedule: true });
  await settle(card);

  // Play a schedule now from the list.
  card.shadowRoot.querySelector('.hf-schedule button[aria-label="Edit schedules"]').click();
  await settle(card);
  card.shadowRoot.querySelector('dialog button[aria-label="Play Wake up now"]').click();
  await flush();
  assert.deepEqual(requests.at(-1), { op: "play_sched", i: 0 });
  card._closeScheduleDialog();
  await card.updateComplete;

  // Right-click (or hold) a favorite to edit it.
  card.shadowRoot.querySelectorAll(".hf-chip")[0].dispatchEvent(new Event("contextmenu", { cancelable: true }));
  await settle(card);
  const form = () => card.shadowRoot.querySelector("dialog .hf-form");
  assert.equal(card.shadowRoot.querySelector("dialog .hf-title").textContent.trim(), "Edit favorite");
  assert.match(form().textContent, /Sound: Brown Noise/, "a readable sound name from the file");
  const name = form().querySelector("input.hf-input");
  name.value = "Brown noise soft";
  name.dispatchEvent(new Event("input"));
  await card.updateComplete;
  const light = form().querySelector('input[type="checkbox"]');
  light.checked = true;
  light.dispatchEvent(new Event("change"));
  await card.updateComplete;
  const effect = form().querySelector('select[aria-label="Light effect"]');
  effect.value = "candle";
  effect.dispatchEvent(new Event("change"));
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  const { wake_alarm, wait_if_playing, snooze_minutes, ...plan } = LISTS.ring[0].plan;
  assert.deepEqual(requests.at(-1), {
    op: "ring_save", rev: 12, i: 0, name: "Brown noise soft",
    step: { on: true, effect: "candle", uri: LISTS.ring[0].uri, vol: 30, clock: 0, loop: true, rgbw: [0, 0, 0, 255], b: 30 },
    plan: { ...plan, step_events: true },
  }, "the whole favorite, its plan without the alarm fields");

  // The Favorites tab: move one up.
  const list = () => card.shadowRoot.querySelector("dialog");
  assert.equal(list().querySelector('.hf-tabs [aria-selected="true"]').textContent.trim(), "Favorites");
  list().querySelector('button[aria-label="Move Bedtime up"]').click();
  await settle(card);
  assert.deepEqual(requests.at(-1), { op: "ring_move", i: 1, to: 0, rev: 12 });

  // A new favorite, a copy of Bedtime.
  list().querySelector(".hf-actions button").click();
  await card.updateComplete;
  const from = form().querySelector("select.hf-input");
  from.value = "1";
  from.dispatchEvent(new Event("change"));
  await card.updateComplete;
  [...form().querySelectorAll(".hf-actions button")].at(-1).click();
  await settle(card);
  assert.deepEqual(requests.at(-1), {
    op: "ring_save", rev: 12, name: "Night light",
    step: { on: true, effect: "none", uri: LISTS.ring[1].uri, vol: 25, clock: 0, loop: true, rgbw: [255, 60, 0, 0], b: 10 },
  });

  // Delete takes two taps.
  list().querySelectorAll(".hf-sched-main")[1].click();
  await card.updateComplete;
  form().querySelector(".danger").click();
  await card.updateComplete;
  form().querySelector(".danger").click();
  await settle(card);
  assert.deepEqual(requests.at(-1), { op: "ring_delete", i: 1, rev: 12 });
  card.remove();
});

test("icons for the ESPHome firmware's renamed sounds", async () => {
  const SEL = "select.hatch_stock_sound";
  for (const [sound, icon] of [["Ocean (older recording)", "mdi:waves"], ["Brahms Lullaby", "mdi:music-note"], ["Water", "mdi:water"]]) {
    const { card } = makeCard({ sound_entity: SEL }, { states: { [SEL]: { state: sound, attributes: { options: ["None", sound] } } } });
    await card.updateComplete;
    assert.equal(card.shadowRoot.querySelector(".shape ha-icon").icon, icon, sound);
    card.remove();
  }
});

test("ESPHome Hatch: a refusal without a revision keeps the form and shows the Hatch's words", async () => {
  const msg = "Update the Hatch card or use the Hatch page to edit steps with event names";
  const { card } = makeFirmwareCard({ show_schedule: true }, {
    reply: (body) => (body.op === "sched_save" ? { status: 409, body: JSON.stringify({ ok: false, error: msg }) } : { status: 200, body: '{"ok":true}' }),
  });
  await settle(card);
  card._openScheduleDialog();
  await settle(card);
  card._hfEdit(card._hfLists.scheds[0]);
  await card.updateComplete;
  [...card.shadowRoot.querySelectorAll(".hf-form .hf-actions button")].at(-1).click();
  await settle(card);
  assert.ok(card.shadowRoot.querySelector(".hf-form"), "the form stays open");
  assert.equal(card.shadowRoot.querySelector(".hf-message.error").textContent.trim(), msg);
  card.remove();
});
