# 🌙 Hatch Card for Home Assistant

[![GitHub Release](https://img.shields.io/github/v/release/eyalgal/hatch-card)](https://github.com/eyalgal/hatch-card/releases)
[![Downloads](https://img.shields.io/github/downloads/eyalgal/hatch-card/total.svg)](https://github.com/eyalgal/hatch-card/releases)
[![Community Forum](https://img.shields.io/badge/Community-Forum-5294E2.svg)](https://community.home-assistant.io/t/hatch-card-the-all-in-one-card-for-your-hatch-sound-machine/913174)
[![Buy Me A Coffee](https://img.shields.io/badge/buy_me_a-coffee-yellow)](https://www.buymeacoffee.com/eyalgal)

<img width="1000" alt="Hatch Card, sound, light and a sleep timer for any speaker: a blue night light with a sleep timer, a green OK-to-wake card, and a card with brightness, sounds, scenes and timer controls" src="https://raw.githubusercontent.com/eyalgal/hatch-card/main/assets/readme-hero.png" />

One card for a sound machine or speaker and its night light: sound, light and
a sleep timer in one place. It works with any media player, with or without a
light. It's built for the **Hatch Rest**, so Hatch owners also get the toddler
lock, clock brightness and battery.

---

## 🆕 New in v2

* **Sleep timers that turn things off.** Start a timer from the card. When it
  ends, Home Assistant turns off the light and stops the sound, even with every
  dashboard closed. You can pick other end actions, like turning the light
  green for OK-to-wake. While it runs, add or remove 5 minutes, pause or
  cancel. Needs the
  [Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration),
  and the timer also shows on every
  [Simple Timer Card](https://github.com/eyalgal/simple-timer-card).
  A `timer.*` helper still works too. See [Timer](CONFIGURATION.md#timer).

  <img width="1000" alt="A Hatch card with a running sleep timer and -5m, +5m, pause and Cancel buttons, next to Simple Timer Card showing the same timer, in light and dark" src="https://raw.githubusercontent.com/eyalgal/hatch-card/main/assets/readme-timer.png" />

* **Readable sounds.** "Brown Noise" instead of "BrownNoise", and the Time for
  Bed and Time to Rise routines in their own groups in the sound picker. The
  new `{favorite}` placeholder shows the Hatch favorite that's playing.
* **Sounds for any speaker (v2.1).** The sound picker also works with a
  speaker's sources, or with a `select` such as the
  [ESPHome Hatch firmware](https://github.com/redi2001/hatch-rest-esphome)'s
  sound list. Lights with effects get an effect picker.
* **Schedules and favorites on the Hatch (v2.1).** With the
  [ESPHome Hatch firmware](https://github.com/redi2001/hatch-rest-esphome),
  the card shows the next schedule (skip it, start it now, or edit the
  schedules), plays and edits the touch-ring favorites, and can use the
  Hatch's own timer, which ends even if Home Assistant is down.
* **Ready for Home Assistant 2026.12.** The editor works without the `mwc`
  components Home Assistant removed, and has a new Timer section. On a
  Sections dashboard, every control and every line of scenes takes one grid
  row.

---

## 🚀 Highlights

* **Light and sound in one card**: brightness, volume, sounds, scenes and
  scripts
* **Sleep timer** with a ring around the icon and the time left
* **Hatch extras**: toddler lock, clock brightness, battery and a wake-up time
* **Horizontal or vertical**, with the controls always showing or behind an
  expand button
* **Backgrounds** that follow the light color or show the volume
* **Theme aware**: controls match Home Assistant's tile cards, and
  `--hatch-control-*` variables tune them
* **Visual editor** for every option

<img width="1000" alt="Hatch Card layouts: horizontal with a volume background, vertical, an expand button, Hatch device controls, a kitchen speaker without a light, and a themed card" src="https://raw.githubusercontent.com/eyalgal/hatch-card/main/assets/readme-layouts.png" />

---

## 🔌 Works with

* **Hatch Rest+**, which the card is built and tested with, and the other
  Hatch devices that the [Hatch integration](https://github.com/dahlb/ha_hatch)
  supports, such as the Rest, Rest Mini and Restore.
* **Hatch Rest on the [ESPHome firmware](https://github.com/redi2001/hatch-rest-esphome)**,
  with no cloud: set `sound_entity` to its sound list, and show its schedules
  and favorites. See [A Hatch on the ESPHome firmware](CONFIGURATION.md#a-hatch-on-the-esphome-firmware).
* **Any media player.** The light is optional. Without one, the card is a
  speaker remote with volume, sounds (its sources) and scenes.
* **Any light.** Brightness, colors, effects and scenes work with any `light`
  entity.

The Hatch extras take any entity of the right kind: a `switch` for the toddler
lock, a `light` for the clock, and a `sensor` for the battery.

Needs Home Assistant 2024.11 or later. The
[Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration) needs
2025.6 or later.

---

## 📦 Installation

### Marketplace (fka HACS) (recommended)

Hatch Card is in **Marketplace (fka HACS)**.

[![Open the card in Marketplace (fka HACS)](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=eyalgal&repository=hatch-card)

For timers that turn things off when they end, also install the
[Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration).

### Manual

1. Download `hatch-card.js` from the [latest release](https://github.com/eyalgal/hatch-card/releases).
2. Copy it to `config/www`.
3. Add it to your dashboard resources:

```yaml
resources:
  - url: /local/hatch-card.js
    type: module
```

---

## 🚦 Quick start

A Hatch with its light:

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
```

Add brightness, sounds and a sleep timer behind an expand button:

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
show_expand_button: true
show_brightness_control: true
show_sound_control: true
show_timer: true
```

Any other speaker:

```yaml
type: custom:hatch-card
media_player_entity: media_player.kitchen_speaker
show_volume_slider: true
```

Everything else is in the editor and in
[`CONFIGURATION.md`](CONFIGURATION.md).

**Guides:** [Sounds](CONFIGURATION.md#sounds) · [Timer](CONFIGURATION.md#timer) ·
[Scenes](CONFIGURATION.md#scene-configuration) ·
[Time selector](CONFIGURATION.md#time-selector-v150) ·
[Examples](CONFIGURATION.md#use-cases--examples) ·
[Theming](CONFIGURATION.md#theming-v160)

**Using an AI assistant to write your card?** Point it at
[`llms.txt`](https://raw.githubusercontent.com/eyalgal/hatch-card/main/llms.txt),
a short, exact summary of the options.

---

## ⬆️ Updating to v2

Most cards work as before. What changed:

* **`timer_entity: timer.*`** keeps working. To move to the integration, remove
  `timer_entity` and replace your `timer.finished` automation with
  `timer_end_actions`.
* **Removed:** `sync_hatch_timer`, `timer_entity: input_text.*`,
  `timer_action_turn_off_light` and `timer_action_light_color`. They did
  nothing. Open the card editor and save, and it removes them.
* **Home Assistant 2024.11** or later is needed.

More in [Migrating from 1.x](CONFIGURATION.md#migrating-from-1x) and the
[release notes](https://github.com/eyalgal/hatch-card/releases).

---

## ❤️ Support

If you enjoy this card and want to support it:

<a href="https://coff.ee/eyalgal" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60">
</a>

## License

MIT. See [`LICENSE`](LICENSE).
