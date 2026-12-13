# Hatch Card configuration

Every option of [Hatch Card](README.md). The visual editor covers all of them.

- [Options](#options)
- [Secondary info](#secondary-info)
- [Sounds](#sounds)
- [Timer](#timer)
- [A Hatch on the ESPHome firmware](#a-hatch-on-the-esphome-firmware)
- [Time Selector](#time-selector-v150)
- [Scene Configuration](#scene-configuration)
- [Use Cases & Examples](#use-cases--examples)
- [Actions](#actions)
- [Theming](#theming-v160)

## Options

| Name                       | Type      | Default             | Description                                                                                    |
| :------------------------- | :-------- | :------------------ | :--------------------------------------------------------------------------------------------- |
| `type`                     | `string`  | **Required**        | `custom:hatch-card`                                                                            |
| `media_player_entity`      | `string`  | **Required**        | The entity ID of your media player.                                                            |
| `light_entity`             | `string`  | `null`              | The entity ID of your light. Optional.                                                         |
| `sound_entity`             | `string`  | `null`              | A `select` or `input_select` with the sounds. See [Sounds](#sounds).                           |
| `name`                     | `string`  | Entity Name         | A custom name for the card.                                                                    |
| `icon`                     | `string`  | `mdi:speaker`       | A custom icon. If not set, it uses a dynamic, sound-specific icon.                             |
| `user_photo`               | `string`  | `null`              | A URL to a photo to use instead of an icon.                                                    |
| `layout`                   | `string`  | `horizontal`        | Card layout. Can be `horizontal` or `vertical`.                                                |
| `background_mode`          | `string`  | `full`              | Card background style: `full` (color fill), `volume` (fill based on volume), or `none`.        |
| `secondary_info`           | `string`  | `Volume {volume}%`  | Custom text. Placeholders: `{volume}`, `{sound}`, `{favorite}`, `{brightness}`, `{next_schedule}`, `{turns_off}`. Set to `''` to hide. See [Secondary info](#secondary-info). |
| `controls_order`           | `array`   | `[...]`             | The order of the expanded controls: `brightness`, `effect`, `clock_brightness`, `volume_slider`, `volume_presets`, `sound`, `favorites`, `scenes`, `timer`, `schedule`, `time`, `toddler_lock`. A control missing from your list doesn't show. |
| `show_volume_buttons`      | `boolean` | `true`              | Show the volume up/down buttons.                                                               |
| `show_volume_slider`       | `boolean` | `false`             | Show a volume slider in the expanded controls.                                                 |
| `show_expand_button`       | `boolean` | `false`             | If `true`, additional controls are hidden behind an expand button.                             |
| `show_sound_control`       | `boolean` | `false`             | Show the sound picker in the expanded view. See [Sounds](#sounds).                             |
| `show_brightness_control`  | `boolean` | `false`             | Show the brightness slider in the expanded view.                                               |
| `show_brightness_when_off` | `boolean` | `false`             | Show the brightness slider even when the light is off.                                         |
| `show_effect_control`      | `boolean` | `false`             | Show a light effect picker, for lights that have effects.                                      |
| `show_timer`               | `boolean` | `false`             | Show the sleep timer row in the expanded view. See [Timer](#timer).                            |
| `timer_source`             | `string`  | `auto`              | `auto`, `integration` ([Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration)), `entity` (a `timer.*` helper) or `device` (the Hatch's own timer, [ESPHome firmware](#a-hatch-on-the-esphome-firmware)). |
| `timer_entity`             | `string`  | `null`              | A `timer.*` helper. Optional with the integration.                                             |
| `timer_presets`            | `array`   | `[15, 30, 60, 120]` | Timer presets in minutes.                                                                      |
| `timer_step`               | `number`  | `5`                 | Minutes the − and + buttons remove or add (integration and `device`).                          |
| `timer_end_actions`        | `array`   | `[turn_off_light, stop_sound]` | What happens when the timer ends (integration only). See [When the timer ends](#when-the-timer-ends). |
| `timer_end_light_color`    | `array`   | `null`              | Color for `set_light_color`: `[r, g, b]`, `'r,g,b'` or a color name.                           |
| `timer_end_brightness`     | `number`  | `null`              | Brightness (1–100) for `set_light_color`. Optional.                                            |
| `timer_end_volume`         | `number`  | `null`              | Volume (0–100) for `set_volume`.                                                               |
| `show_scenes`              | `boolean` | `false`             | Show the scene buttons in the expanded view.                                                   |
| `show_schedule`            | `boolean` | `false`             | Show the Hatch's next schedule, with Skip, Start now and Edit. [ESPHome firmware](#a-hatch-on-the-esphome-firmware) only. |
| `show_favorites`           | `boolean` | `false`             | Show the Hatch's touch-ring favorites as buttons. [ESPHome firmware](#a-hatch-on-the-esphome-firmware) only. |
| `esphome_device`           | `string`  | `null`              | The Hatch's ESPHome name, as in its actions (`hatch_a1b2c3` in `esphome.hatch_a1b2c3_hatch_request`). Only needed when the card can't tell your Hatches apart. |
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
| `{sound}` | The sound. Hatch sounds get a readable name: "Brown Noise", not "BrownNoise", and "Bedtime Birdcalls", not "TimeForBed.BedtimeBirdCalls". When a Hatch favorite is playing, its name. |
| `{favorite}` | The name of the Hatch favorite that is playing (`current_favorite_name`), or nothing. |
| `{brightness}` | The light brightness, 0–100. |
| `{next_schedule}` | The Hatch's next schedule: "Bedtime 7:00 PM", "Wake up tomorrow 6:30 AM". [ESPHome firmware](#a-hatch-on-the-esphome-firmware) only. |
| `{turns_off}` | When what is on turns off: "9:30 PM". [ESPHome firmware](#a-hatch-on-the-esphome-firmware) only. |

An empty placeholder drops out with the separator next to it: with no favorite playing, `{sound} · {favorite} · {volume}%` shows `Brown Noise · 35%`.

While a timer runs, the time left is added at the end.

```yaml
secondary_info: '{sound} • {volume}%'
```

---

## Sounds

The sound picker, `{sound}`, the sound icon and a scene's `sound_mode` all use the same list. The card takes it from the first of these that exists:

1. **`sound_entity`**: a `select` or `input_select`. A Hatch on the [ESPHome Hatch firmware](https://github.com/redi2001/hatch-rest-esphome) has one, named *Stock Sound*.
2. **The media player's sound modes** (`sound_mode_list`), as the [Hatch integration](https://github.com/dahlb/ha_hatch) has. Hatch's bedtime and wake-up routines get their own groups.
3. **The media player's sources** (`source_list`), as many speakers have: inputs, radio stations or playlists.

```yaml
# A Hatch on the ESPHome firmware
type: custom:hatch-card
media_player_entity: media_player.hatch_a1b2c3_speaker
light_entity: light.hatch_a1b2c3_night_light
sound_entity: select.hatch_a1b2c3_stock_sound
show_sound_control: true
show_effect_control: true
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

With `timer_source: auto` (the default), a `timer.*` helper in `timer_entity` wins, so existing automations keep working. Without one, the card uses the integration. Without the integration, a Hatch on the [ESPHome firmware](#a-hatch-on-the-esphome-firmware) uses its own timer. Set `timer_source` to `integration`, `entity` or `device` to choose.

If `timer_entity` isn't a `timer.*` helper, the card ignores it, logs a warning in the browser console, and the editor explains why.

### Migrating from 1.x

- **`timer_entity: timer.*`** keeps working. To move to the integration, remove `timer_entity` (or set `timer_source: integration`), and replace your `timer.finished` automation with `timer_end_actions`.
- **`timer_entity: input_text.*`, `timer_action_turn_off_light` and `timer_action_light_color`** have done nothing since v1.3.0. Remove them, or open the card editor and save. Use `timer_end_actions` with the integration instead, then delete the `input_text` helper.
- **`sync_hatch_timer`** is removed. It called a Hatch timer action that the Hatch integration doesn't have.

---

## A Hatch on the ESPHome firmware

The [ESPHome Hatch firmware](https://github.com/redi2001/hatch-rest-esphome) keeps the favorites (the touch ring) and the schedules on the Hatch, so they run without Home Assistant or Wi-Fi. The card shows them and changes them. It needs a build with the Hatch's page (`hatch-plus-web.yaml`, in the release image).

The card finds the Hatch's entities and actions on its own, from the device of `media_player_entity`. With more than one Hatch, if the card can't tell them apart, set `esphome_device`.

```yaml
type: custom:hatch-card
media_player_entity: media_player.hatch_a1b2c3_speaker
light_entity: light.hatch_a1b2c3_night_light
sound_entity: select.hatch_a1b2c3_stock_sound
show_favorites: true
show_schedule: true
show_timer: true
secondary_info: '{next_schedule}'
```

### Favorites

`show_favorites` adds one row with the touch ring's favorites. Tap one to start it on the Hatch. The one that is on is filled in. With many favorites, the row scrolls sideways.

Hold a favorite (or right-click it) to edit it, or use the edit button at the end of the row. The **Favorites** tab lists them all:

- rename one, and change its light (on or off, color, brightness, effect) and volume;
- move one up the touch ring;
- play one;
- add a new one: a light only, or a copy of another favorite;
- delete one (it asks for a second tap).

A favorite's sound, and routines with several steps, are set on the Hatch's own page. The card keeps them as they are when you save.

### Next schedule

`show_schedule` adds a row with the next schedule and when it starts, with three buttons:

- **Skip**: leaves out its next start, once.
- **Start now**: starts it now; it ends when it would have. Only for a schedule due within six hours, and never a wake-up alarm.
- **Edit**: opens the schedules.

On a narrow card the row keeps Edit; Skip and Start now are at the top of the schedules.

While a wake-up alarm is on, the row shows **Snooze** and **Stop** instead.

### Schedules

Edit opens a list of the Hatch's schedules. Switch each one on or off, play one now, or tap it to change:

- its name, start time, days and how long it lasts;
- what it plays: keep it, or take a favorite's light and sound. A schedule keeps its own copy, so a later change to the favorite doesn't change the schedule;
- the light (on or off, color, brightness, effect) and the volume;
- skip the next start.

**New schedule** adds one; it starts with the first favorite. **Delete** asks for a second tap. **Wake-up alarms** has Pause and Resume.

Fades, sunrise colors, routines with several steps and the alarm's snooze length are set on the Hatch's own page. The card keeps them as they are when you save.

If the schedules or favorites changed on the Hatch while you were editing, the card doesn't save. It reads them again and goes back to the list, so you can check and edit again.

### The Hatch's own timer

`timer_source: device` uses the Hatch's own timer. It turns everything off when it ends, even if Home Assistant or the Wi-Fi is down. The timer row has the presets, − and + and Cancel. There is no pause, and `timer_end_actions` don't apply.

### Turns Off on the icon

When something on the Hatch is set to end (a schedule's length, a favorite's own time, or the Hatch's timer), the ring on the icon and the time left show it, even if the card didn't start it. The timer row doesn't offer Cancel for it.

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
| `sound_mode`     | `string`  | The sound to play, from the card's [sound list](#sounds), as it is named there (example: `'WhiteNoise'` on a Hatch). |
| `volume`         | `number`  | Set the volume from 0–100.                                                                       |

## Use Cases & Examples

### Toddler OK-to-wake nap timer


With the [Simple Timer Card integration](https://github.com/eyalgal/simple-timer-card-integration), the card does it all: when the nap timer ends, the sound stops and the light turns green.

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


```yaml
type: custom:hatch-card
light_entity: light.rest_plus
media_player_entity: media_player.rest_plus
layout: vertical
name: Johnny's Hatch
secondary_info: '{sound}'
```

### All-in-One Control Center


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
