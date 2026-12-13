# AGENTS.md

Instructions for AI coding agents working on this repository. For writing card
YAML for a user, see [llms.txt](llms.txt) and [CONFIGURATION.md](CONFIGURATION.md).

## What this is

A Home Assistant dashboard card, `custom:hatch-card`, built with Lit and
installed through Marketplace (fka HACS). It controls a speaker or sound
machine and its light. It is built for and tested on the Hatch Rest, and works
with any media player.

## Layout

- `src/hatch-card.js`: the whole card, in one file.
  - Sound helpers (`soundSourceFor`, `formatSoundName`, `getSoundIcon`) at the top.
  - ESPHome Hatch firmware helpers (`findHatchFirmware`, `HF_*`, `hf*`) after the timer helpers.
  - `HatchCard`: the card. Its `_hf*` methods are the ESPHome Hatch firmware's
    schedules, favorites and timer.
  - `HatchCardEditor`: the visual editor.
- `hatch-card.js`: the build output, which Marketplace serves. It is committed.
- `tests/*.test.mjs`: `node:test` + jsdom tests against the built file.
- `CONFIGURATION.md`: every option. `README.md`: the overview.
- `assets/`: images for the README and release notes, rendered from the real card.

## Commands

```sh
npm install
npm run build   # rollup: src/hatch-card.js -> hatch-card.js
npm test        # builds, then runs every test
```

Run `npm test` before committing. Commit `src/hatch-card.js` and the rebuilt
`hatch-card.js` together, and never edit the build output by hand. CI checks
that the committed build matches the source.

## Rules

- **Configs keep working.** A user's existing YAML must work after an update.
  Removing an option is a breaking change for a major version only.
- **New options** need:
  - a default in `setConfig`;
  - the same default in the editor's `_configDefaults`, so saved YAML stays minimal;
  - an editor control, and a row in CONFIGURATION.md.
- **Sounds** come from one place, `soundSourceFor`: a `select` in
  `sound_entity`, else the media player's `sound_mode_list` (Hatch), else its
  `source_list`. Only Hatch sound modes are reformatted (`formatSoundName`).
- **Timers:** a valid `timer.*` helper in `timer_entity` wins under
  `timer_source: auto`; otherwise the Simple Timer Card integration (the
  `sensor.*` with `simple_timer_card_api`). Its timers are found by
  `metadata.source: hatch-card` and `metadata.media_player`. Keep the card
  working without the integration. With neither, a Hatch on the ESPHome firmware uses its own
  timer (`timer_source: device`).
- **ESPHome Hatch firmware** ([redi2001/hatch-rest-esphome](https://github.com/redi2001/hatch-rest-esphome)):
  schedules and favorites are kept on the Hatch. Read them with
  `esphome.<node>_hatch_items` and change them with `esphome.<node>_hatch_request`
  (both response-only: `callWS` with `return_response: true`). Requests follow
  the firmware's `docs/requests.md`. Send the `rev` the edited item was read
  with, and go back to the list on a 409. A save replaces the whole item, so
  send back every field that was read.
- **Sections grid:** each always-visible control row, and each line of scenes,
  is one grid row (56px, 8px gaps). `getGridOptions` and the CSS must agree.
- **Editor:** use `ha-form` selectors, not `mwc-*` or raw `ha-select`
  children; Home Assistant replaces its components between releases.
- **Docs:** update CONFIGURATION.md (and README.md for headline features) in
  the same change. Call HACS "Marketplace (fka HACS)". Plain, short sentences.
- **Comments:** only where the code needs explaining.

## Tests

Tests import the built file into jsdom and drive a card with a fake `hass`
(`makeCard` in `tests/hatch-card.test.mjs`). Add a test for each behaviour you
add or fix, and check that it fails without the change.

## Releases

The version is in three places: the header comment and `cardVersion` in
`src/hatch-card.js`, and `package.json`. To release:

1. Work on a branch whose name differs from the tag. Open a PR to `main`.
2. `gh release create vX.Y.Z --target <full commit SHA>`, as a pre-release
   first if it needs testing.
3. The release workflow builds and attaches `hatch-card.js` when the release
   is published. If it doesn't run, upload the build with
   `gh release upload --clobber`.
4. Check that the attached file is byte-identical to the build.
5. To promote, merge the PR with a merge commit (so the tag stays in `main`'s
   history), then mark the release Latest.

Release notes describe the release as final, with no install steps.
Screenshots are rendered from the real card.
