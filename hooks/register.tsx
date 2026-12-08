import type { Register, ThemeSetArgs } from 'claude-code'
import { makeColors } from './make-colors.js'

const { theme, problems } = makeColors({
  label: 'Lain // The Wired',
  only: 'dark',
  roles: {
    accent:  '#39ff14', // phosphor green
    danger:  '#ff2244', // alert red
    success: '#00e050', // wired green
    warning: '#ffb000', // amber
    pro:     '#00ffe0', // cyan wired
  },
  dark: {
    gray: {
      anchors: {
        'surface-0':      '#010301', // near-void black
        'surface-1':      '#060b06',
        'surface-2':      '#0a110a',
        'surface-3':      '#0d160d',
        'text-primary':   '#39ff14', // phosphor
        'text-secondary': '#1db010',
        'text-muted':     '#139d13',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { color: '#010301' },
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
      color: '#39ff14',
      backgroundColor: '#060b06',
      borderColor: '#1db010',
      borderWidth: 1,
      radius: 2,
      paddingX: 14,
      paddingY: 10,
    },
    UserMessage: {
      color: '#39ff14',
      backgroundColor: '#0a110a',
      borderColor: '#39ff14',
      borderWidth: 1,
      radius: 2,
      paddingX: 12,
      paddingY: 8,
    },
    ToolUse: {
      color: '#1db010',
      backgroundColor: '#030603',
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
