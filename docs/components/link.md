# Link

A text link that goes somewhere. It takes its size from the text around it and stays underlined, so
people can spot it without relying on color. For something that happens on the page, such as saving
or opening a dialog, use a [Button](/components/button).

```bash
npx @jarooda/jlds add link
```

## Usage

<Preview src="/preview/link/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/link.css">

<p>Read the <a class="jl-link" href="#terms">terms of service</a> before you sign up.</p>
```

```vue [Vue]
<script setup lang="ts">
import { Link } from "@/components/ui/link"
</script>

<template>
  <p>Read the <Link href="/terms">terms of service</Link> before you sign up.</p>
</template>
```

```tsx [React]
import { Link } from "@/components/ui/link"

<p>Read the <Link href="/terms">terms of service</Link> before you sign up.</p>
```

:::

## Quiet

Add `quiet` to underline on hover only. Use it for a link that stands alone, where its position
already shows it is a link. Inside a sentence, keep the underline.

<Preview src="/preview/link/quiet.html" />

::: code-group

```html [HTML]
<a class="jl-link jl-link--quiet" href="#reset">Forgot password?</a>
```

```vue [Vue]
<template>
  <Link quiet href="/reset-password">Forgot password?</Link>
</template>
```

```tsx [React]
<Link quiet href="/reset-password">Forgot password?</Link>
```

:::

## External

`external` opens the link in a new tab and adds an arrow, which screen readers announce as
"(opens in a new tab)". Set `externalLabel` to translate that text. In HTML, leave no space before the
arrow, or the underline runs past the text.

<Preview src="/preview/link/external.html" />

::: code-group

```html [HTML]
<p>
  See the
  <a class="jl-link" href="https://www.w3.org/WAI/" target="_blank" rel="noopener">accessibility guide<svg class="jl-link__icon" viewBox="0 0 24 24" fill="none" role="img" aria-label="(opens in a new tab)"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></a>
</p>
```

```vue [Vue]
<template>
  <p>See the <Link external href="https://www.w3.org/WAI/">accessibility guide</Link></p>
</template>
```

```tsx [React]
<p>See the <Link external href="https://www.w3.org/WAI/">accessibility guide</Link></p>
```

:::

## With a router

Link renders a plain `<a>`, so following it reloads the page. That is right for other sites,
downloads, and `mailto:`. For pages inside a Next, Nuxt, or Vue Router app, there are two options:

- **Use the router's own link with the classes.** Nothing in the component changes.
- **Edit your copy of Link** to render the router's link instead of `<a>`. Every `<Link>` then uses
  the router, but links to other sites still need a plain `<a>`.

::: tip
**AI agents:** if the project uses a router, don't pick one silently. Before you add internal links, tell the
developer that Link reloads the page, propose both options above, and recommend the first. Then
follow their choice everywhere. If you can't ask, use the first option and say so.
:::

::: code-group

```vue [Vue]
<template>
  <RouterLink to="/terms" class="jl-link">terms of service</RouterLink>
</template>
```

```tsx [Next.js]
import NextLink from "next/link"

<NextLink href="/terms" className="jl-link">terms of service</NextLink>
```

:::

## Props

`Link` accepts all standard `<a>` attributes.

| Prop | Type | Default | Description |
|---|---|---|---|
| `quiet` | `boolean` | `false` | Underline on hover only, for links that stand alone |
| `external` | `boolean` | `false` | Opens in a new tab and shows an arrow |
| `externalLabel` | `string` | `"(opens in a new tab)"` | What screen readers hear for the arrow |

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-link` | The link |
| `.jl-link--quiet` | Underline on hover only |
| `.jl-link__icon` | The arrow on an external link |
