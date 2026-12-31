import { readdirSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { npmVersion, pinVersion } from '../scripts/npm-version.mjs'

// Grouped by the job a component does, so readers can find one without knowing its name.
const componentGroups: Record<string, string[]> = {
  'Actions': ['button', 'icon-button', 'toggle', 'segmented-control', 'toolbar'],
  'Forms': [
    'field', 'input', 'textarea', 'number-input', 'otp-input', 'select', 'combobox', 'date-picker', 'time-picker', 'wheel', 'checkbox',
    'radio-group', 'switch', 'slider', 'rating', 'file-upload'
  ],
  'Overlays': [
    'dialog', 'drawer', 'popover', 'dropdown-menu', 'context-menu', 'tooltip', 'command-palette', 'anchored-popup'
  ],
  'Navigation': ['sidebar', 'bottom-nav', 'tabs', 'link', 'breadcrumb', 'pagination', 'stepper'],
  'Data display': [
    'table', 'responsive-table', 'chart', 'stat', 'timeline', 'tree-view', 'item', 'description-list', 'swipe-row', 'avatar',
    'badge', 'tag', 'kbd', 'snippet'
  ],
  'Feedback': ['alert', 'banner', 'toast', 'progress', 'spinner', 'skeleton', 'empty-state'],
  'Layout': [
    'app-shell', 'page-header', 'card', 'accordion', 'collapsible', 'carousel', 'resizable',
    'scroll-area', 'divider'
  ]
}

const titleCase = (slug: string) => slug.replace(/(^|-)(\w)/g, (_, dash, c) => (dash && ' ') + c.toUpperCase()).replace('Otp', 'OTP')

// Fail the build if a component page is missing from the sidebar, or the reverse.
{
  const listed = Object.values(componentGroups).flat()
  const pages = readdirSync(new URL('../components', import.meta.url))
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => f.slice(0, -3))
  const drift = [
    ...pages.filter((p) => !listed.includes(p)),
    ...listed.filter((p, i) => !pages.includes(p) || listed.indexOf(p) !== i)
  ]
  if (drift.length) throw new Error(`componentGroups is out of sync with docs/components: ${drift.join(', ')}`)
}

// Shared by the /cli/ and /registry/ prefixes so both sections appear under the
// single "Reference" nav item.
const referenceSidebar = [
  {
    text: 'CLI Reference',
    items: [
      { text: 'Overview & Config', link: '/cli/' },
      { text: 'init', link: '/cli/init' },
      { text: 'add', link: '/cli/add' },
      { text: 'update', link: '/cli/update' },
      { text: 'list', link: '/cli/list' }
    ]
  },
  {
    text: 'Registry',
    items: [
      { text: 'How it works', link: '/registry/' },
      { text: 'Self-hosting', link: '/registry/self-hosting' }
    ]
  }
]

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "jlds",
  description: "Design system for rapid prototyping. It exists to let a designer or agent stand up a polished, production-credible interface in minutes.",
  sitemap: { hostname: 'https://jlds.jaluwibowo.id' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    // Geist, from the same stylesheet URL the components load, so it is fetched once.
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap' }],
    ['link', { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'llms.txt' }]
  ],
  markdown: {
    // The default light theme's oranges and greens fall below 4.5:1 on code blocks.
    theme: { light: 'github-light-high-contrast', dark: 'github-dark' },
    config(md) {
      md.core.ruler.before('normalize', 'pin-version', (state) => {
        state.src = pinVersion(state.src)
      })
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/favicon.svg',
    // Exposed to the custom Layout slot (see theme/index.ts → NpmVersion.vue).
    npmVersion,
    nav: [
      { text: 'Guide', link: '/guide/what-is-jlds' },
      { text: 'Components', link: '/components/' },
      { text: 'Examples', link: '/examples/' },
      { text: 'Reference', link: '/cli/' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'What is JLDS?', link: '/guide/what-is-jlds' },
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'UI rules', link: '/guide/ui-rules' }
          ]
        },
        {
          text: 'Customization',
          items: [
            { text: 'Theming', link: '/guide/theming' },
            { text: 'Responsive', link: '/guide/responsive' },
            { text: 'HTML', link: '/guide/vanilla-html' }
          ]
        }
      ],
      '/components/': [
        { text: 'Components', items: [{ text: 'Overview', link: '/components/' }] },
        ...Object.entries(componentGroups).map(([text, slugs]) => ({
          text,
          items: slugs.sort().map((slug) => ({ text: titleCase(slug), link: `/components/${slug}` }))
        }))
      ],
      '/examples/': [
        {
          text: 'Examples',
          items: [
            { text: 'Overview', link: '/examples/' },
            { text: 'Dashboard', link: '/examples/dashboard' },
            { text: 'Sign in', link: '/examples/sign-in' },
            { text: 'Data table', link: '/examples/data-table' },
            { text: 'Settings', link: '/examples/settings' },
            { text: 'Detail page', link: '/examples/detail' },
            { text: 'Empty, loading & error', link: '/examples/empty-states' },
            { text: 'Checkout', link: '/examples/checkout' },
            { text: 'Command & search', link: '/examples/command' },
            { text: 'Kanban board', link: '/examples/kanban' },
            { text: 'File explorer', link: '/examples/file-explorer' },
            { text: 'Landing page', link: '/examples/marketing' }
          ]
        }
      ],
      // CLI and Registry share one sidebar so both live under the single
      // "Reference" nav item. Bound to both prefixes so the full sidebar
      // shows regardless of which section the visitor lands on.
      '/cli/': referenceSidebar,
      '/registry/': referenceSidebar
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/jarooda/jlds' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present <a href="https://jaluwibowo.id" target="_blank" rel="noopener">Jalu Wibowo Aji</a>'
    }
  },
  base: '/'
})
