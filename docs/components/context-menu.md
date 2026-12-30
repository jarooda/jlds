# Context Menu

Actions for the thing under the pointer. It opens on right-click, long press, or from the keyboard,
and uses the same items as [Dropdown Menu](/components/dropdown-menu).

```bash
npx @jarooda/jlds add context-menu
```

**Also put every action somewhere visible**, such as a "more" button on the row or a toolbar. Nothing
on the page shows that a context menu exists, so many people never find it. It is a shortcut, not the
only way.

## Usage

Right-click the row, or press and hold it on a touch screen. The button on the right has the same
actions.

<Preview src="/preview/context-menu/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/dropdown-menu.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/context-menu.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/item.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/icon-button.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/util.js" defer></script>
<!-- for the visible "more" button -->
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/dropdown-menu.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/context-menu.js" defer></script>

<div class="jl-context-menu">
  <div class="jl-item">
    <span class="jl-item__body">
      <span class="jl-item__title">Q3 report.pdf</span>
      <span class="jl-item__desc">2.4 MB</span>
    </span>
    <span class="jl-item__trailing">
      <!-- the same actions, somewhere visible -->
      <span class="jl-menu">
        <button type="button" class="jl-iconbtn jl-iconbtn--ghost jl-iconbtn--md" aria-label="Actions for Q3 report.pdf"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button>
        <div class="jl-menu__pop" role="menu" data-side="bottom" data-align="end" hidden>
          <button type="button" role="menuitem" class="jl-menu__item"><span class="jl-menu__item-label">Rename</span></button>
          <button type="button" role="menuitem" class="jl-menu__item"><span class="jl-menu__item-label">Download</span></button>
          <div class="jl-menu__sep" role="separator"></div>
          <button type="button" role="menuitem" class="jl-menu__item jl-menu__item--danger"><span class="jl-menu__item-label">Delete</span></button>
        </div>
      </span>
    </span>
  </div>
  <div class="jl-menu__pop" role="menu" aria-label="Actions for Q3 report.pdf" hidden>
    <button type="button" role="menuitem" class="jl-menu__item"><span class="jl-menu__item-label">Rename</span></button>
    <button type="button" role="menuitem" class="jl-menu__item"><span class="jl-menu__item-label">Download</span></button>
    <div class="jl-menu__sep" role="separator"></div>
    <button type="button" role="menuitem" class="jl-menu__item jl-menu__item--danger"><span class="jl-menu__item-label">Delete</span></button>
  </div>
</div>
```

```vue [Vue]
<script setup lang="ts">
import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from "@/components/ui/context-menu"
</script>

<template>
  <ContextMenu label="Actions for Q3 report.pdf">
    <template #trigger>
      <FileRow name="Q3 report.pdf" />
    </template>
    <ContextMenuItem @select="rename">Rename</ContextMenuItem>
    <ContextMenuItem @select="download">Download</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem tone="danger" @select="remove">Delete</ContextMenuItem>
  </ContextMenu>
</template>
```

```tsx [React]
import { ContextMenu } from "@/components/ui/context-menu"

<ContextMenu label="Actions for Q3 report.pdf" trigger={<FileRow name="Q3 report.pdf" />}>
  <ContextMenu.Item onSelect={rename}>Rename</ContextMenu.Item>
  <ContextMenu.Item onSelect={download}>Download</ContextMenu.Item>
  <ContextMenu.Separator />
  <ContextMenu.Item tone="danger" onSelect={remove}>Delete</ContextMenu.Item>
</ContextMenu>
```

:::

`FileRow` stands for your own row. Labels, icons, shortcuts, and checkable items work as in
[Dropdown Menu](/components/dropdown-menu#checkable-items).

## One menu for many rows

For a table or a long list, wrap the whole thing once and note which row was used. The wrapper is a
`<div>`, so it can't go around a single `<tr>`.

::: code-group

```html [HTML]
<div class="jl-context-menu" id="files">
  <table class="jl-table">…<tr data-id="42">…</tr>…</table>
  <div class="jl-menu__pop" role="menu" aria-label="File actions" hidden>…</div>
</div>

<script>
  let fileId
  document.querySelector("#files").addEventListener("contextmenu", (e) => {
    fileId = e.target.closest("[data-id]")?.dataset.id
  })
</script>
```

```vue [Vue]
<ContextMenu label="File actions">
  <template #trigger>
    <Table>
      <TableRow v-for="file in files" :key="file.id" @contextmenu="current = file">…</TableRow>
    </Table>
  </template>
  <ContextMenuItem @select="rename(current)">Rename</ContextMenuItem>
</ContextMenu>
```

```tsx [React]
<ContextMenu
  label="File actions"
  trigger={
    <Table>
      {files.map((file) => (
        <Table.Row key={file.id} onContextMenu={() => setCurrent(file)}>…</Table.Row>
      ))}
    </Table>
  }
>
  <ContextMenu.Item onSelect={() => rename(current)}>Rename</ContextMenu.Item>
</ContextMenu>
```

:::

Long press and the keyboard send the same `contextmenu` event, so this covers them too. To open
no menu at all on some part, such as a table header, call `preventDefault()` on the event there.

## Behavior

- **Text fields keep the browser's menu**, so people can still paste and fix spelling.
- **Links and images inside lose it**, including "Open in new tab". Leave them outside if people need it.
- **On phones** the menu opens as a bottom sheet, and a long press no longer selects text in the area.
- **Focus** goes to the first item, and back to where it was on close.

## Keyboard

The keyboard opens the menu for the focused element, so the area needs something focusable, such as a
row link or button.

| Key | Action |
|---|---|
| <kbd>Shift</kbd> <kbd>F10</kbd> or the Menu key | Open the menu |
| <kbd>↑</kbd> <kbd>↓</kbd> | Move between items, wrapping at the ends |
| <kbd>Home</kbd> <kbd>End</kbd> | Move to the first or last item |
| <kbd>Enter</kbd> <kbd>Space</kbd> | Run the focused item |
| <kbd>Esc</kbd> <kbd>Tab</kbd> | Close the menu |

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `ReactNode` | — | The area that opens the menu (React). Vue uses the `trigger` slot |
| `label` | `string` | — | Name of the menu for screen readers |

Other attributes go to the wrapper around the area. The items are the Dropdown Menu ones, with the
same props: `ContextMenu.Item` in React, `ContextMenuItem` in Vue, and so on.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-context-menu` | The area that opens the menu |
| `.jl-menu__pop` | The menu, as a direct child of the area. Start it `hidden`, and name it with `aria-label` |

The items use the [Dropdown Menu classes](/components/dropdown-menu#css-classes-html).
