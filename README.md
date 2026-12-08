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
| `surface-0` | `#060010` | near-void indigo-black |
| `surface-1` | `#0d0820` | panels, sidebars |
| `surface-2` | `#130d2a` | elevated surfaces |
| `surface-3` | `#1a1235` | selection, hover |
| `text-primary` | `#c4b5fd` | soft lavender — main text |
| `text-secondary` | `#9b72cf` | mid violet |
| `text-muted` | `#6b4fa0` | muted, metadata |
| accent | `#c77dff` | electric violet |
| danger | `#ff3a6e` | wired red |
| success | `#00e5ff` | cyan signal |
| warning | `#ffd60a` | amber |
| pro | `#80ffdb` | seafoam |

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
