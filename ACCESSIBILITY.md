# Accessibility

Solar System Explorer is a WebGL experience, so this page records what is
supported today and where the limits are. It is a description of current
behaviour, not a conformance claim.

## Keyboard

The explorer can be driven without a pointer:

| Key | Action |
| --- | --- |
| `Space` | Pause / resume animation |
| `←` / `→` | Previous / next world or destination |
| `1`–`8` | Select Mercury through Neptune directly |
| `0` / `9` | Select Sun / Pluto |
| `C` | Open the comparison suite |
| `O` | System overview |
| `R` | Reset camera |
| `Esc` | Close dialog / stop tour |

Form fields and buttons keep their native keyboard behaviour; shortcuts do
not hijack typing. Icon-only controls (zoom, reset camera, settings,
fullscreen, audio, dialog close) carry `aria-label`s, toggle controls expose
`aria-pressed` / `aria-expanded`, and the current destination is marked with
`aria-current`.

## Motion

If the operating system requests reduced motion
(`prefers-reduced-motion: reduce`), the solar and deep-space scenes start
paused and CSS animation/transition durations are collapsed. Motion can be
resumed from the playback controls.

## When WebGL is unavailable

If WebGL 2 cannot start, or the scene fails to load, a labelled static
fallback is shown instead of a blank canvas. Planet details, comparisons
and deep-space field notes remain readable, and a retry control is offered.

## Known limits

- The 3D canvas itself has no text alternative for the rendered scene;
  the same facts are available in the details and comparison panels.
- Orbit labels are buttons, but free camera orbiting (drag / pinch) has no
  keyboard equivalent beyond the zoom and reset controls.
- Ambient audio is off until explicitly enabled and can be muted from the
  header.

Found an accessibility problem? Please open an issue with your browser,
input method (keyboard, screen reader, touch) and the screen you were on.
