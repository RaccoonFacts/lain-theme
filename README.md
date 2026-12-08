# lain-theme

A Claude Code mod that themes the UI with a Serial Experiments Lain aesthetic — phosphor green on near-void black, monospace everything, 1px green borders.

![preview](preview.svg)

## Install

```
/plugin install lain-theme --marketplace RaccoonFacts/lain-theme
```

Or clone and load manually:

```powershell
# Windows
git clone https://github.com/RaccoonFacts/lain-theme "$env:USERPROFILE\.claude\plugins\lain-theme"
```

The theme applies on session start. No configuration needed.

## Palette

| Role | Hex | Use |
|------|-----|-----|
| `surface-0` | `#010301` | near-void black background |
| `surface-1` | `#060b06` | panels, sidebars |
| `surface-2` | `#0a110a` | elevated surfaces |
| `surface-3` | `#0d160d` | selection, hover |
| `text-primary` | `#39ff14` | phosphor green — main text |
| `text-secondary` | `#1db010` | secondary text, borders |
| `text-muted` | `#139d13` | muted, metadata |
| accent | `#39ff14` | phosphor green |
| danger | `#ff2244` | alert red |
| success | `#00e050` | wired green |
| warning | `#ffb000` | amber |
| pro | `#00ffe0` | cyan |

## Files

```
lain-theme/
├── .claude-plugin/
│   └── plugin.json
├── hooks/
│   ├── hooks.json
│   ├── register.tsx      ← theme definition
│   ├── make-colors.js    ← color derivation engine
│   └── make-colors.d.ts
└── preview.svg
```

## How it works

The mod registers a `session.start` hook that calls `$.theme.set()` with the full color ramp, backdrop color, and message bubble styles. Falls back to base colors if styled rendering isn't available on the current surface.

Requires Claude Code desktop app with mod support.
