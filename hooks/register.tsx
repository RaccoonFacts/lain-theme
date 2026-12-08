import type { Register, ThemeSetArgs } from 'claude-code'
import { makeColors } from './make-colors.js'

const { theme, problems } = makeColors({
  label: 'Lain // The Wired',
  only: 'dark',
  roles: {
    accent:  '#c77dff', // electric violet
    danger:  '#ff3a6e', // wired red
    success: '#00e5ff', // cyan signal
    warning: '#ffd60a', // amber
    pro:     '#80ffdb', // seafoam
  },
  dark: {
    gray: {
      anchors: {
        'surface-0':      '#060010', // near-void indigo-black
        'surface-1':      '#0d0820',
        'surface-2':      '#130d2a',
        'surface-3':      '#1a1235',
        'text-primary':   '#c4b5fd', // soft lavender
        'text-secondary': '#9b72cf', // mid violet
        'text-muted':     '#6b4fa0', // muted purple
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { color: '#060010' },
}

const STYLED: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: {
      fontFamily: ['mono'],
      fontSize: 14,
      lineHeight: 22,
      letterSpacing: 0,
    },
    Heading: {
      fontFamily: ['mono'],
      letterSpacing: 1,
    },
    AssistantMessage: {
      color: '#c4b5fd',
      backgroundColor: '#0d0820',
      borderColor: '#5b21b6',
      borderWidth: 1,
      radius: 2,
      paddingX: 14,
      paddingY: 10,
    },
    UserMessage: {
      color: '#c4b5fd',
      backgroundColor: '#130d2a',
      borderColor: '#c77dff',
      borderWidth: 1,
      radius: 2,
      paddingX: 12,
      paddingY: 8,
    },
    ToolUse: {
      color: '#9b72cf',
      backgroundColor: '#08051a',
      radius: 2,
      paddingX: 8,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(STYLED)
      if (!set.isDrawn) {
        $.ui.status('lain: ' + set.reason)
      }
    } catch {
      // Older build — apply without style
      try {
        const set = await $.theme.set(BASE)
        if (!set.isDrawn) {
          $.ui.status('lain: ' + set.reason)
        }
      } catch (err) {
        $.ui.toast(String(err))
      }
    }

    return next(e)
  })
}
