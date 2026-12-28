import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export interface ComponentLink {
  text: string
  link: string
}

declare const data: ComponentLink[]
export { data }

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'components')

// Every component page, read from the folder at build time so the homepage list
// can't drift from the docs.
export default {
  watch: ['../../components/*.md'],
  load(): ComponentLink[] {
    return readdirSync(dir)
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .sort()
      .map((f) => {
        const name = f.replace(/\.md$/, '')
        const heading = readFileSync(join(dir, f), 'utf8').match(/^#\s+(.+)$/m)
        return { text: heading?.[1].trim() ?? name, link: `/components/${name}` }
      })
  }
}
