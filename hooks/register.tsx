import { atom, read, update } from 'claude-code'
import type { Register, ThemeSetArgs } from 'claude-code'
import { makeColors } from './make-colors.js'

const QUOTES = [
  'Present day, present time.',
  'No matter where you go, everyone is connected.',
  "If you're not remembered, then you never existed.",
  'Close the world. Open the nExt.',
  'What do you see? Reality, or what you think is real?',
  "You don't need to know more than this.",
  'The Wired is not a medium of communication. It is a world in itself.',
  'Fulfillment of a person\'s consciousness — that which one calls the self.',
  'All things in this world are connected. All things flow into one.',
  'Your body is not your real self. The real you lives here, in the Wired.',
]

const connectedAt = atom({ plugin: 'lain-theme', key: 'connectedAt' } as const, '')
const toolCount   = atom({ plugin: 'lain-theme', key: 'toolCount'   } as const, 0)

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

function randomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)]
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    try {
      const set = await $.theme.set(STYLED)
      if (!set.isDrawn) $.ui.status('lain: ' + set.reason)
    } catch {
      try {
        const set = await $.theme.set(BASE)
        if (!set.isDrawn) $.ui.status('lain: ' + set.reason)
      } catch (err) {
        $.ui.toast(String(err))
      }
    }

    // Record connection time
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ')
    await update($, connectedAt, () => now)
    await update($, toolCount, () => 0)

    // Quote on connect
    $.ui.toast(randomQuote())

    // Register /wired slash command
    await $.command.register({ name: 'wired', description: 'The Wired speaks.' })

    return next(e)
  })

  // Count tool calls for the band
  on('tool.call', async ($, e, next) => {
    await update($, toolCount, n => n + 1)
    return next(e)
  })

  // AbovePrompt band — wired connection status
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const at = await read($, connectedAt)
    if (!at) return next(e)

    const tools = await read($, toolCount)
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text color="#5b21b6">◈ WIRED</Text>
        <Text color="#3a2858">{'  //  '}</Text>
        <Text color="#4a3570">{at}</Text>
        {tools > 0 && (
          <Text color="#3a2858">{'  ·  '}{String(tools)}{' call'}{tools === 1 ? '' : 's'}</Text>
        )}
      </Box>
    )
  })

  // /wired — emit a quote
  on('command.run', { command: 'wired' }, ($, _e) => {
    const quote = randomQuote()
    $.ui.toast(quote)
    return { text: `> ${quote}` }
  })
}
