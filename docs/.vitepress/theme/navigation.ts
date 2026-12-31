import { nextTick } from 'vue'
import { onContentUpdated } from 'vitepress'
import { primaryColor, primaryText } from './viewport'

const KEY = 'jlds-docs-framework'
const FRAMEWORKS = ['HTML', 'Vue', 'React']

const labelOf = (input: Element) =>
  input.parentElement?.querySelector(`label[for="${input.id}"]`)?.textContent?.trim() ?? ''

function savedFramework() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null // storage blocked
  }
}

// Show one framework in every code group. This sets the state directly: clicking each
// tab would make VitePress scroll every group into view.
function showFramework(framework: string) {
  document.querySelectorAll('.vp-code-group').forEach((group) => {
    const inputs = [...group.querySelectorAll<HTMLInputElement>('.tabs input')]
    const index = inputs.findIndex((input) => labelOf(input) === framework)
    const blocks = group.querySelector('.blocks')?.children
    if (index < 0 || !blocks) return
    inputs[index].checked = true
    ;[...blocks].forEach((block, i) => block.classList.toggle('active', i === index))
  })
}

function onTabChange(event: Event) {
  const input = event.target as HTMLElement
  if (!input.matches?.('.vp-code-group .tabs input')) return
  const framework = labelOf(input)
  if (!FRAMEWORKS.includes(framework)) return
  try {
    localStorage.setItem(KEY, framework)
  } catch {
    // storage blocked: still applies to this page
  }
  // Blocks above change height too, so keep the clicked tab where it was.
  const top = input.parentElement!.getBoundingClientRect().top
  showFramework(framework)
  window.scrollBy({ top: input.parentElement!.getBoundingClientRect().top - top, behavior: 'instant' })
}

function revealActiveSidebarLink() {
  const sidebar = document.querySelector('.VPSidebar')
  const link = sidebar?.querySelector('.VPSidebarItem.is-link.is-active')
  if (!sidebar || !link) return
  const box = sidebar.getBoundingClientRect()
  const { top, bottom } = link.getBoundingClientRect()
  if (top < box.top + 80 || bottom > box.bottom - 40) {
    sidebar.scrollTop += top - box.top - box.height / 2
  }
}

// Full-screen previews open in their own tab, so the link carries the preview settings.
function addPreviewSettings(event: Event) {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="/examples/preview/"]')
  if (!link) return
  const query = new URLSearchParams()
  if (document.documentElement.classList.contains('dark')) query.set('dark', '')
  if (primaryColor.value) query.set('primary', primaryColor.value)
  if (primaryText.value === 'black') query.set('text', 'black')
  link.search = query.toString()
}

export function setupNavigation() {
  if (typeof window !== 'undefined') {
    document.addEventListener('change', onTabChange)
    // pointerdown covers every mouse button, click covers the keyboard.
    document.addEventListener('pointerdown', addPreviewSettings, true)
    document.addEventListener('click', addPreviewSettings, true)
  }
  onContentUpdated(() => {
    const framework = savedFramework()
    if (framework) showFramework(framework)
    nextTick(revealActiveSidebarLink)
  })
}
