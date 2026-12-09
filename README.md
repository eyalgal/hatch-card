# 🌙 Hatch Card for Home Assistant
[![GitHub Release][release_badge]][release]
[![Downloads][downloads_badge]][release]
[![Community Forum][forum_badge]][forum]
[![Buy Me A Coffee][bmac_badge]][bmac]

<!-- Link references -->
[release_badge]: https://img.shields.io/github/v/release/eyalgal/hatch-card
[release]: https://github.com/eyalgal/hatch-card/releases
[downloads_badge]: https://img.shields.io/github/downloads/eyalgal/hatch-card/total.svg
[forum_badge]: https://img.shields.io/badge/Community-Forum-5294E2.svg
[forum]: https://community.home-assistant.io/t/hatch-card-the-all-in-one-card-for-your-hatch-sound-machine/913174
[bmac_badge]: https://img.shields.io/badge/buy_me_a-coffee-yellow
[bmac]: https://www.buymeacoffee.com/eyalgal

A sleek, modern, and highly customizable Lovelace card to control your Hatch Rest devices in Home Assistant. This card combines light and media player controls into a single, intuitive interface.

> This card was built for and tested with the **Hatch Rest+**. It may work with other Hatch products (like the Rest, Rest Mini, or Restore) if they are supported by the underlying Hatch integration, but functionality is not guaranteed. The card is also flexible enough to be used with other sound and light devices from different brands.

## ✨ Features

- **All-in-One Control:** Manage your device's light and sound from a single card.
- **Sound-Only Mode:** The light entity is optional, so the card can be used as a dedicated media player controller.
- **Sleep Timer (v2.0.0+):** Start a timer from the card and see the time left on the icon. With the [Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration), the light turns off and the sound stops when it ends, with no automation. A `timer.*` helper also works.
- **Time Selector (v1.5.0+):** Set and edit a fixed time of day (wake-up, nap, bedtime) using an `input_datetime` helper, right from the card.
- **Device-Specific Controls:** Native support for Toddler Lock, Clock Brightness, and Battery Level indicators (requires corresponding entities).
- **Customizable Layouts & Controls:** Choose `vertical` or `horizontal` layouts and re-order controls to build your interface.
- **Dynamic Backgrounds:** Set the card background to reflect the light's color, visually represent the volume level, or keep it standard.
- **Full Action Support:** Supports standard Home Assistant `tap_action`, `hold_action`, and `double_tap_action` (tap is icon-only by default).
- **Custom Icons & Photos:** Use dynamic icons that change with the sound, set a static icon, or use a photo.
- **Readable sound names:** `{sound}` shows "Brown Noise", not "BrownNoise", and the sound picker groups the Time for Bed and Time to Rise routines.
- **Easy Configuration:** Configurable through the Lovelace visual UI editor.
- **Haptic Feedback:** Optional tactile feedback on mobile devices.
- **Volume Slider:** Optional volume slider in expanded controls.
- **Custom Controls Order:** Fully customize the order of expanded controls.

## ✅ Requirements

- **Home Assistant:** Version 2024.11 or newer.
- **Hatch Integration (Optional):** For Hatch devices, the [Hatch Rest Integration](https://github.com/dahlb/ha_hatch) by `dahlb` is required.
- For other devices, you only need a `media_player` entity.
- **Timer (optional):** the [Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration) (recommended, Home Assistant 2025.6 or newer), or a `timer.*` helper.

## 🚀 Installation

### Marketplace (fka HACS)

Hatch Card is in Marketplace (fka HACS).

[![Open the card in Marketplace (fka HACS)](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=eyalgal&repository=hatch-card)

or

1. In Home Assistant, open **Marketplace (fka HACS)**.
2. Search for **Hatch Card**.
3. Download it.

Using an AI assistant to write card YAML? Point it at [`llms.txt`](https://raw.githubusercontent.com/eyalgal/hatch-card/main/llms.txt).

## Main Configuration

| Name                       | Type      | Default             | Description                                                                                    |
| :------------------------- | :-------- | :------------------ | :--------------------------------------------------------------------------------------------- |
| `type`                     | `string`  | **Required**        | `custom:hatch-card`                                                                            |
| `media_player_entity`      | `string`  | **Required**        | The entity ID of your media player.                                                            |
| `light_entity`             | `string`  | `null`              | The entity ID of your light. Optional.                                                         |
| `name`                     | `string`  | Entity Name         | A custom name for the card.                                                                    |
| `icon`                     | `string`  | `mdi:speaker`       | A custom icon. If not set, it uses a dynamic, sound-specific icon.                             |
| `user_photo`               | `string`  | `null`              | A URL to a photo to use instead of an icon.                                                    |
| `layout`                   | `string`  | `horizontal`        | Card layout. Can be `horizontal` or `vertical`.                                                |
| `background_mode`          | `string`  | `full`              | Card background style: `full` (color fill), `volume` (fill based on volume), or `none`.        |
| `secondary_info`           | `string`  | `Volume {volume}%`  | Custom text. Placeholders: `{volume}`, `{sound}`, `{favorite}`, `{brightness}`. Set to `''` to hide. See [Secondary info](#secondary-info). |
| `controls_order`           | `array`   | `[...]`             | A list to re-order expanded controls (includes `volume_slider`).                               |
| `show_volume_buttons`      | `boolean` | `true`              | Show the volume up/down buttons.                                                               |
| `show_volume_slider`       | `boolean` | `false`             | Show a volume slider in the expanded controls.                                                 |
| `show_expand_button`       | `boolean` | `false`             | If `true`, additional controls are hidden behind an expand button.                             |
| `show_sound_control`       | `boolean` | `false`             | Show the sound-mode dropdown in the expanded view.                                             |
| `show_brightness_control`  | `boolean` | `false`             | Show the brightness slider in the expanded view.                                               |
| `show_brightness_when_off` | `boolean` | `false`             | Show the brightness slider even when the light is off.                                         |
| `show_timer`               | `boolean` | `false`             | Show the sleep timer row in the expanded view. See [Timer](#timer).                            |
| `timer_source`             | `string`  | `auto`              | `auto`, `integration` (Simple Timer Card integration) or `entity` (a `timer.*` helper).        |
| `timer_entity`             | `string`  | `null`              | A `timer.*` helper. Optional with the integration.                                             |
| `timer_presets`            | `array`   | `[15, 30, 60, 120]` | Timer presets in minutes.                                                                      |
| `timer_step`               | `number`  | `5`                 | Minutes the − and + buttons remove or add (integration only).                                  |
| `timer_end_actions`        | `array`   | `[turn_off_light, stop_sound]` | What happens when the timer ends (integration only). See [When the timer ends](#when-the-timer-ends). |
| `timer_end_light_color`    | `array`   | `null`              | Color for `set_light_color`: `[r, g, b]`, `'r,g,b'` or a color name.                           |
| `timer_end_brightness`     | `number`  | `null`              | Brightness (1–100) for `set_light_color`. Optional.                                            |
| `timer_end_volume`         | `number`  | `null`              | Volume (0–100) for `set_volume`.                                                               |
| `show_scenes`              | `boolean` | `false`             | Show the scene buttons in the expanded view.                                                   |
| `show_toddler_lock`        | `boolean` | `false`             | Show the toddler-lock toggle (requires `toddler_lock_entity`).                                 |
| `show_clock_brightness`    | `boolean` | `false`             | Show the clock-brightness slider (requires `clock_brightness_entity`).                         |
| `show_time`                | `boolean` | `false`             | Show a time selector for an `input_datetime` helper (requires `time_entity`).                   |
| `time_entity`              | `string`  | `null`              | Entity ID of an `input_datetime.*` helper (time-only). Required to enable the time selector.    |
| `time_name`                | `string`  | Entity name         | Optional label shown next to the time selector.                                                |
| `show_battery_indicator`   | `boolean` | `false`             | Show the battery indicator (requires `battery_level_entity`).                                  |
| `toddler_lock_entity`      | `string`  | `null`              | Entity ID for the toddler-lock switch entity.                                                  |
| `clock_brightness_entity`  | `string`  | `null`              | Entity ID for the clock-brightness light entity.                                               |
| `battery_level_entity`     | `string`  | `null`              | Entity ID for the battery-level sensor entity.                                                 |
| `charging_status_entity`   | `string`  | `null`              | Entity ID for the charging-status `binary_sensor`.                                             |
| `volume_presets`           | `array`   | `null`              | An array of volume presets (0–1) for buttons. Example: `[0.25, 0.5, 0.75]`.                     |
| `volume_step`              | `number`  | `0.01`              | Amount to change the volume with each button press.                                            |
| `animation_duration`       | `number`  | `250`               | Duration of animations in ms. Set to `0` to disable.                                           |
| `haptic`                   | `boolean` | `true`              | Enable haptic feedback (vibration) on touch.                                                   |
| `volume_click_control`     | `boolean` | `true`              | When `background_mode` is `volume`, allows setting volume by clicking the card.                |
| `tap_action`               | `object`  | `action: toggle`    | Action to perform on icon tap.                                                                 |
| `hold_action`              | `object`  | `action: more-info` | Action to perform on icon hold.                                                                |
| `double_tap_action`        | `object`  | `action: none`      | Action to perform on icon double tap.                                                          |

---

## Secondary info

`secondary_info` takes these placeholders:

| Placeholder | Shows |
| :-- | :-- |
| `{volume}` | The volume, 0–100. |
| `{sound}` | The sound, with a readable name: "Brown Noise", not "BrownNoise", and "Bedtime Birdcalls", not "TimeForBed.BedtimeBirdCalls". When a Hatch favorite is playing, its name. |
| `{favorite}` | The name of the Hatch favorite that is playing (`current_favorite_name`), or nothing. |
| `{brightness}` | The light brightness, 0–100. |

While a timer runs, the time left is added at the end.

```yaml
secondary_info: '{sound} • {volume}%'
```

---

## Timer

The card starts a sleep timer, shows the time left around the icon, and can do something when the timer ends.

### Recommended: Simple Timer Card integration

With the [Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration), the timer lives in Home Assistant. When it ends, Home Assistant turns off the light and stops the sound, even with every dashboard closed. You don't need an automation.

1. Install **Simple Timer Card Integration** from Marketplace (fka HACS), restart, and add **Simple Timer Card** under **Settings > Devices & services**.
2. Turn on the timer row:

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
show_timer: true
```

The card finds the integration on its own.

While a timer runs, the timer row shows −5m, +5m, pause and Cancel. Cancel stops the timer without the end actions. The presets come back when the timer ends.

The timers also show on every [Simple Timer Card](https://github.com/eyalgal/simple-timer-card) with `storage: integration`, with the card's name, icon and light color.

#### When the timer ends

Set `timer_end_actions` to a list of:

| Value | What happens |
| :-- | :-- |
| `turn_off_light` | The light turns off. |
| `stop_sound` | The sound stops (`media_player.media_stop`). |
| `set_light_color` | The light turns to `timer_end_light_color`, at `timer_end_brightness` if set. It replaces `turn_off_light`. |
| `set_volume` | The volume changes to `timer_end_volume` (0–100). |

The default is `[turn_off_light, stop_sound]`, or `[stop_sound]` without a light. `turn_off_both` is short for both. Use `[]` for no action.

Example: an OK-to-wake nap timer. When it ends, the sound stops and the light turns green.

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
show_expand_button: true
show_timer: true
timer_presets: [60, 90, 120]
timer_end_actions: [stop_sound, set_light_color]
timer_end_light_color: [92, 210, 157]
timer_end_brightness: 40
```

The end actions run as the user who started the timer, so Home Assistant's permissions apply.

For anything else, use an automation on the integration's `simple_timer_card_timer` event. The card's timers carry `metadata.source: hatch-card` and `metadata.media_player`:

```yaml
alias: Hatch - nap is over
triggers:
  - trigger: event
    event_type: simple_timer_card_timer
    event_data:
      event: finished
conditions:
  - condition: template
    value_template: "{{ trigger.event.data.timer.metadata.media_player == 'media_player.rest_plus' }}"
actions:
  - action: notify.notify
    data:
      message: Nap time is over
```

### Timer helper

Without the integration, the card can use a `timer.*` helper:

1. Create a timer helper: **Settings > Devices & services > Helpers > Create helper > Timer**.
2. Add it to the card:

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
show_timer: true
timer_entity: timer.johnny_sleep
timer_presets: [15, 30, 60, 120]
```

The card starts and cancels the helper. It can't act when the timer ends, so use an automation on `timer.finished`:

```yaml
alias: Hatch - Sleep timer finished
mode: single
triggers:
  - trigger: event
    event_type: timer.finished
    event_data:
      entity_id: timer.johnny_sleep
actions:
  - action: light.turn_off
    target:
      entity_id: light.rest_plus
  - action: media_player.media_stop
    target:
      entity_id: media_player.rest_plus
```

### Which one the card uses

With `timer_source: auto` (the default), a `timer.*` helper in `timer_entity` wins, so existing automations keep working. Without one, the card uses the integration. Set `timer_source: integration` or `timer_source: entity` to choose.

If `timer_entity` isn't a `timer.*` helper, the card ignores it, logs a warning in the browser console, and the editor explains why.

### Migrating from 1.x

- **`timer_entity: timer.*`** keeps working. To move to the integration, remove `timer_entity` (or set `timer_source: integration`), and replace your `timer.finished` automation with `timer_end_actions`.
- **`timer_entity: input_text.*`, `timer_action_turn_off_light` and `timer_action_light_color`** have done nothing since v1.3.0. Remove them, or open the card editor and save. Use `timer_end_actions` with the integration instead, then delete the `input_text` helper.
- **`sync_hatch_timer`** is removed. It called a Hatch timer action that the Hatch integration doesn't have.

---

## Time Selector (v1.5.0+)

The time selector lets you set and edit a fixed time of day (for example a wake-up, nap, or bedtime time) directly from the card, using a Home Assistant `input_datetime` helper.

### Setup
1. Create an `input_datetime` helper with **time only**:
   - Settings -> Devices & Services -> Helpers -> Create Helper -> Date/Time
   - Enable **Time**, leave **Date** off.
2. Add it to your card config:

```yaml
type: custom:hatch-card
media_player_entity: media_player.rest_plus
light_entity: light.rest_plus
show_time: true
time_entity: input_datetime.wake_up_time
time_name: Wake-up Time
```

The card shows a time picker. Changing it calls `input_datetime.set_datetime` to update the helper.

### Important
The card only stores the time. It does not do anything when that time arrives.

To act on the time, create an automation that triggers at the value of your `input_datetime` helper.

### Example: turn the light green at the set time (if the device is playing)

```yaml
alias: Wake-up Time
triggers:
  - trigger: time
    at: input_datetime.wake_up_time
conditions:
  - condition: state
    entity_id: media_player.rest_plus
    state: playing
actions:
  - target:
      entity_id: light.rest_plus
    data:
      color_name: green
    action: light.turn_on
mode: single
```

---

## Scene Configuration

The `scenes` option takes a list of scene objects. Each object can define its own set of parameters.

| Name             | Type      | Description                                                                                      |
| :--------------- | :-------- | :----------------------------------------------------------------------------------------------- |
| `name`           | `string`  | **Required.** The name displayed on the scene button.                                            |
| `icon`           | `string`  | An icon for the scene button (example: `mdi:weather-night`).                                     |
| `entity_id`      | `string`  | The entity ID of a Home Assistant scene (`scene.*`) or script (`script.*`). If used, it overrides all other manual settings below. |
| `transition`     | `number`  | Transition time (seconds) for the scene. Not applied to scripts.                                 |
| `turn_off_light` | `boolean` | Set to `true` to turn the light off.                                                             |
| `turn_off_media` | `boolean` | Set to `true` to turn the media player off.                                                      |
| `color`          | `string`  | Set the light color by name (`'red'`) or RGB (`'255,0,0'`).                                      |
| `brightness`     | `number`  | Set the light brightness from 1–100.                                                             |
| `sound_mode`     | `string`  | The sound to play, as the media player names it (example: `'WhiteNoise'`).                       |
| `volume`         | `number`  | Set the volume from 0–100.                                                                       |

## Use Cases & Examples

### Toddler OK-to-wake nap timer

<img width="400" alt="image" src="https://github.com/user-attachments/assets/a1d65498-b953-4db3-aafd-b9747061c93b" />

With the Simple Timer Card integration, the card does it all: when the nap timer ends, the sound stops and the light turns green.

```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
name: Johnny's Hatch
show_expand_button: true
show_timer: true
timer_presets: [60, 90, 120]
timer_end_actions: [stop_sound, set_light_color]
timer_end_light_color: green
timer_end_brightness: 40
```

### Simple Vertical Sound Machine

<img width="400" alt="image" src="https://github.com/user-attachments/assets/ebfc3f2e-252a-4c75-97ac-924d93725cee" />

```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
layout: vertical
name: Johnny's Hatch
secondary_info: '{sound}'
```

### All-in-One Control Center

<img width="400" alt="image" src="https://github.com/user-attachments/assets/d9dd8f72-f6f3-4c95-ad3b-9b5896784115" />

```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
name: Johnny's Hatch
background_mode: volume
secondary_info: 'Sound: {sound} • Brightness: {brightness}%'
show_expand_button: true
show_brightness_control: true
show_sound_control: true
show_timer: true
timer_presets: [15, 30, 60, 120]
volume_presets: [0.25, 0.5, 0.75, 1.0]
```

### Minimalist Nightstand Control

<img width="400" alt="image" src="https://github.com/user-attachments/assets/2cbcd45a-8e9c-4f34-8b46-7c07b5dab466" />

```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
name: Johnny's Hatch
show_expand_button: true
show_scenes: true
show_brightness_control: true
show_sound_control: true
scenes_per_row: 3
scenes:
  - name: Reading
    icon: mdi:book-open-page-variant
    brightness: 40
    turn_off_media: true
    color: white
  - name: Sleep
    icon: mdi:weather-night
    color: red
    brightness: 5
    sound_mode: WhiteNoise
    volume: 35
  - name: Off
    icon: mdi:power-off
    turn_off_light: true
    turn_off_media: true
```

## Actions

The card supports standard Home Assistant actions for `tap_action`, `hold_action`, and `double_tap_action`.

Example: change the light to green on a long press:

```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
hold_action:
  action: call-service
  service: light.turn_on
  target:
    entity_id: light
  data:
    color_name: green
```

The icon is keyboard accessible: focus it with <kbd>Tab</kbd> and press <kbd>Enter</kbd> or <kbd>Space</kbd> to run the `tap_action`.

## Theming (v1.6.0+)

Controls (sliders, buttons, sound selector, time picker, toddler lock) follow your Home Assistant theme the same way the built-in tile card features do. They use these standard theme variables:

| Variable | Used for |
| :-- | :-- |
| `ha-card-features-border-radius`, `ha-border-radius-lg` | Control corner radius |
| `disabled-color` | Background of inactive controls (at 20% opacity) |
| `primary-color`, `text-primary-color` | Toddler lock, active preset text |
| `ha-tile-icon-border-radius` | Icon shape |
| `ha-tile-info-primary-font-size` / `-font-weight` / `-color` | Name |
| `ha-tile-info-secondary-font-size` / `-font-weight` / `-color` | Secondary info |
| `ha-font-family-body`, `ha-font-size-*`, `ha-font-weight-*` | Control text |

Sliders and active buttons use the light's current color (or `state-icon-color` / `primary-color` when there is no light color).

To tune the card specifically, set any of these in your theme or with card-mod:

| Variable | Default |
| :-- | :-- |
| `hatch-control-height` | `42px` |
| `hatch-control-border-radius` | `ha-card-features-border-radius` → `ha-border-radius-lg` → `12px` |
| `hatch-control-background` | `disabled-color` |
| `hatch-focus-color` | `secondary-text-color` |
| `hatch-switch-on-color` | `primary-color` |

```yaml
# Example theme snippet
my-theme:
  hatch-control-border-radius: 21px
  hatch-control-height: 40px
```

```yaml
# Example card-mod override for a single card
type: custom:hatch-card
media_player_entity: media_player.rest_plus
card_mod:
  style: |
    ha-card {
      --hatch-control-border-radius: 21px;
      --hatch-switch-on-color: var(--accent-color);
    }
```

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## ❤️ Support

If you find this card useful and would like to support it, you can buy me a coffee:

<a href="https://coff.ee/eyalgal" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>
