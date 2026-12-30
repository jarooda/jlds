import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import Preview from './components/Preview.vue'
import NpmVersion from './components/NpmVersion.vue'
import AgentHint from './components/AgentHint.vue'
import ComponentIndex from './components/ComponentIndex.vue'
import ViewportControl from './components/ViewportControl.vue'
import { setupNavigation } from './navigation'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(NpmVersion),
      // Floating viewport switcher — drives every <Preview> on the page via the
      // shared viewportWidth store.
      'doc-before': () => h(ViewportControl),
      'doc-footer-before': () => h(AgentHint),
      'home-hero-image': () => h(Preview, { src: '/preview/home/hero.html', bare: true })
    })
  },
  setup: setupNavigation,
  enhanceApp({ app }) {
    app.component('Preview', Preview)
    app.component('ComponentIndex', ComponentIndex)
  }
} satisfies Theme
