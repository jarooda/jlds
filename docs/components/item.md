# Item

A row in a list: optional media, a title, a description, and something at the end, such as a value,
a [Badge](/components/badge), or a control. Use it for members, files, order lines, and settings.
For rows with several columns to compare, use a [Table](/components/table).

```bash
npx @jarooda/jlds add item
```

## Usage

Wrap rows in `Item.Group` (React), `ItemGroup` (Vue), or `.jl-item-group` (HTML) to get the spacing
and the lines between them. An Item also works on its own, for example inside a table cell.

<Preview src="/preview/item/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/item.css">

<div class="jl-item-group">
  <div class="jl-item">
    <span class="jl-item__media"><span class="jl-avatar" style="width:32px;height:32px;font-size:13px;background:#7c5cff" aria-hidden="true">AL</span></span>
    <span class="jl-item__body">
      <span class="jl-item__title">Ada Lovelace</span>
      <span class="jl-item__desc">ada@example.com</span>
    </span>
    <span class="jl-item__trailing">Owner</span>
  </div>
  <div class="jl-item">
    <span class="jl-item__media"><span class="jl-avatar" style="width:32px;height:32px;font-size:13px;background:#10b981" aria-hidden="true">AT</span></span>
    <span class="jl-item__body">
      <span class="jl-item__title">Alan Turing</span>
      <span class="jl-item__desc">alan@example.com</span>
    </span>
    <span class="jl-item__trailing"><span class="jl-badge jl-badge--warning">Invite sent</span></span>
  </div>
</div>
```

```vue [Vue]
<script setup lang="ts">
import { Item, ItemGroup } from "@/components/ui/item"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
</script>

<template>
  <ItemGroup>
    <Item title="Ada Lovelace" description="ada@example.com" trailing="Owner">
      <template #media><Avatar name="Ada Lovelace" /></template>
    </Item>
    <Item title="Alan Turing" description="alan@example.com">
      <template #media><Avatar name="Alan Turing" /></template>
      <template #trailing><Badge color="warning">Invite sent</Badge></template>
    </Item>
  </ItemGroup>
</template>
```

```tsx [React]
import { Item } from "@/components/ui/item"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

<Item.Group>
  <Item
    media={<Avatar name="Ada Lovelace" />}
    title="Ada Lovelace"
    description="ada@example.com"
    trailing="Owner"
  />
  <Item
    media={<Avatar name="Alan Turing" />}
    title="Alan Turing"
    description="alan@example.com"
    trailing={<Badge color="warning">Invite sent</Badge>}
  />
</Item.Group>
```

:::

## Links and buttons

Pass `href` to make the whole row a link, or a click handler to make it a button. `disabled` works
on both. Don't put another button, link, or input inside such a row: browsers and screen readers
can't handle one control inside another.

<Preview src="/preview/item/interactive.html" />

::: code-group

```html [HTML]
<div class="jl-item-group">
  <a class="jl-item jl-item--interactive" href="#profile">
    <span class="jl-item__body">
      <span class="jl-item__title">Profile</span>
      <span class="jl-item__desc">Name, photo, and bio</span>
    </span>
    <span class="jl-item__trailing"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></span>
  </a>
  <button type="button" class="jl-item jl-item--interactive">
    <span class="jl-item__body"><span class="jl-item__title">Export data</span></span>
  </button>
  <button type="button" class="jl-item jl-item--interactive" disabled>
    <span class="jl-item__body">
      <span class="jl-item__title">Transfer ownership</span>
      <span class="jl-item__desc">Only the owner can do this</span>
    </span>
  </button>
</div>
```

```vue [Vue]
<template>
  <ItemGroup>
    <Item href="/settings/profile" title="Profile" description="Name, photo, and bio">
      <template #trailing><ChevronRight :size="16" /></template>
    </Item>
    <Item title="Export data" @click="exportData" />
    <Item title="Transfer ownership" description="Only the owner can do this" disabled @click="transfer" />
  </ItemGroup>
</template>
```

```tsx [React]
<Item.Group>
  <Item
    href="/settings/profile"
    title="Profile"
    description="Name, photo, and bio"
    trailing={<ChevronRight size={16} />}
  />
  <Item title="Export data" onClick={exportData} />
  <Item title="Transfer ownership" description="Only the owner can do this" disabled onClick={transfer} />
</Item.Group>
```

:::

## Settings rows

Put a control at the end of the row. Add `stack` when the control is wide, such as an
[Input](/components/input) or a [Select](/components/select): it gets a fixed column, and moves below
the text on phones. Leave it off for small controls such as a [Switch](/components/switch).

The title does not name the control by itself. Use a `<label>` as the title, or give the control an
`aria-label`.

<Preview src="/preview/item/stack.html" />

::: code-group

```html [HTML]
<div class="jl-item-group">
  <div class="jl-item jl-item--stack">
    <span class="jl-item__body">
      <label class="jl-item__title" for="workspace">Workspace name</label>
      <span class="jl-item__desc">Shown in invites and emails.</span>
    </span>
    <span class="jl-item__trailing">
      <span class="jl-input-wrap jl-input-wrap--md"><input id="workspace" class="jl-input" type="text" value="Acme" /></span>
    </span>
  </div>
  <div class="jl-item">
    <span class="jl-item__body"><span class="jl-item__title">Weekly summary</span></span>
    <span class="jl-item__trailing">
      <label class="jl-switch jl-switch--md"><input type="checkbox" role="switch" class="jl-switch__input" aria-label="Weekly summary" checked /><span class="jl-switch__track"><span class="jl-switch__thumb"></span></span></label>
    </span>
  </div>
</div>
```

```vue [Vue]
<template>
  <ItemGroup>
    <Item stack description="Shown in invites and emails.">
      <template #title><label for="workspace">Workspace name</label></template>
      <template #trailing><Input id="workspace" v-model="name" /></template>
    </Item>
    <Item title="Weekly summary">
      <template #trailing><Switch v-model="weekly" aria-label="Weekly summary" /></template>
    </Item>
  </ItemGroup>
</template>
```

```tsx [React]
<Item.Group>
  <Item
    stack
    title={<label htmlFor="workspace">Workspace name</label>}
    description="Shown in invites and emails."
    trailing={<Input id="workspace" defaultValue="Acme" />}
  />
  <Item title="Weekly summary" trailing={<Switch defaultChecked aria-label="Weekly summary" />} />
</Item.Group>
```

:::

## Accessibility

- An interactive row is a real `<a>` or `<button>`, so Tab, Enter, and (for buttons) Space work.
- To have screen readers announce a list and its length, add `role="list"` to the group and
  `role="listitem"` to each row that is not a link or a button. In HTML you can use `<ul>` and `<li>`.

## Props

`Item` accepts all standard HTML attributes, plus `target` and `rel` for links.

| Prop | Type | Default | Description |
|---|---|---|---|
| `media` | `React.ReactNode` | — | Avatar, icon, or thumbnail before the text |
| `title` | `React.ReactNode` | — | The main text |
| `description` | `React.ReactNode` | — | Secondary text below the title |
| `trailing` | `React.ReactNode` | — | Text, a Badge, or a control at the end |
| `align` | `"center" \| "start"` | `"center"` | Vertical alignment. Use `start` next to a tall control |
| `stack` | `boolean` | `false` | For a wide control: moves it below the text on phones |
| `href` | `string` | — | Makes the row a link |
| `disabled` | `boolean` | `false` | Turns off a link or button row |

In Vue, `title`, `description`, and `trailing` are props with a slot of the same name for richer
content. `media` is a slot only.

`Item.Group` (React) and `ItemGroup` (Vue) have no props of their own.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-item-group` | Wrapper: row spacing and dividers |
| `.jl-item` | One row |
| `.jl-item--interactive` | Add to a row that is an `<a>` or `<button>` |
| `.jl-item--start` | Align content to the top |
| `.jl-item--stack` | Wide control that moves below the text on phones |
| `.jl-item__media` | Avatar, icon, or thumbnail |
| `.jl-item__body` | Holds the title and description |
| `.jl-item__title` / `__desc` | Main and secondary text |
| `.jl-item__trailing` | Value or control at the end |
