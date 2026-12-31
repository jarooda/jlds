import { ref } from 'vue'

// Shared viewport state — a single control (PreviewSettings.vue) drives every
// <Preview> on the page at once, so readers can flip the whole set of examples
// to a mobile / tablet / desktop width and see the system adapt cohesively.
// null = Fit (each frame fills the docs column, no horizontal scroll).
export interface Viewport {
  label: string
  value: number | null
  icon: 'fit' | 'mobile' | 'tablet' | 'desktop'
}

export const VIEWPORTS: Viewport[] = [
  { label: 'Fit', value: null, icon: 'fit' },
  { label: 'Mobile', value: 380, icon: 'mobile' },
  { label: 'Tablet', value: 768, icon: 'tablet' },
  { label: 'Desktop', value: 1024, icon: 'desktop' }
]

export const viewportWidth = ref<number | null>(null)

// How many <Preview>s the current page has. The control hides itself at zero.
export const previewCount = ref(0)

// The primary color picked for every <Preview>, as #rrggbb. null = the JLDS emerald.
export const primaryColor = ref<string | null>(null)

// The text color on top of it. Black suits pale colors.
export const primaryText = ref<'white' | 'black'>('white')
