# Context

Domain language for gol.ms, a one-page personal site.

- **Frame**: one rendered state of the typewriter line plus the delay until the next one.
- **Playback**: the endless sequence of frames that types, shows, deletes and clears each text in turn.
- **Theme palette**: the per-theme background colours; the single source for the CSS variables, the browser `theme-color` and the web manifest.
- **Site**: the site identity (canonical URL, JSON-LD, metadata, manifest) derived from `config`.
- **Page shell**: the header, main and footer skeleton shared by every route.
