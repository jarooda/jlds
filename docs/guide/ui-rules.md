# UI rules

How to compose JLDS components into a clean interface. Written for people and AI agents alike:
follow these rules whenever you build or edit a screen with JLDS. If the user or the project's own
design guide says otherwise, that wins.

## Before you build

- Check the full [component list](/components/) before writing custom UI. If JLDS has the
  component, use it.
- Read the component's page before using it. Use its own props (`hint`, `error`, `description`,
  `actions`) instead of adding loose elements around it.
- Start from the closest [example](/examples/) when one matches the screen.

## Descriptions and help text

Default to **no description**. A clear title or label is enough most of the time. When extra text
is worth having, choose where it goes by what it does:

| The text… | Use |
|---|---|
| Repeats the title or label in other words | Nothing. Delete it |
| Names an icon-only button, or adds a short hint to a control that already does something | [Tooltip](/components/tooltip) on that control |
| Explains a label, term, or metric, and is nice to know | [Popover](/components/popover) opened by an info [Icon Button](/components/icon-button) beside the label |
| Is needed to fill in a field correctly (format, limit, who sees it) | [Field](/components/field) `hint` |
| Says what went wrong with a field | [Field](/components/field) `error` |
| Warns about a cost, a consequence, or data loss | Visible text next to the action, or an [Alert](/components/alert) |
| Explains why a view is empty and what to do next | [Empty State](/components/empty-state) `description` |

- Do not put a `<p>` under every page title, card title, or settings row. One description per page
  header at most, and only when it says something the title does not.
- **Tooltips do not appear on touch devices.** Never put information there that someone needs to
  finish a task. Do not attach one to an info icon that does nothing else: on a phone it becomes a
  dead button. Use a Popover, which opens on tap.
- Keep tooltips to a short phrase, with no links or buttons inside.
- A tooltip does not replace a label. Icon-only buttons still need `aria-label`, and inputs still
  need a visible label. A placeholder is not a label.

For example, in React:

```tsx
// Avoid: the text only restates the label
<Field label="Full name" hint="Enter your full name.">…</Field>

// Prefer
<Field label="Full name">…</Field>

// Extra context, available on demand with a click or a tap
<Popover trigger={<IconButton size="sm" aria-label="About active users"><Info /></IconButton>}>
  Anyone who signed in during the last 30 days.
</Popover>
```

## Actions

- One `primary` [Button](/components/button) per view or dialog. Use `secondary` or `ghost` for the
  rest.
- Label buttons with what they do: "Delete project", not "OK" or "Submit".
- Confirm destructive actions in a [Dialog](/components/dialog) that names what will be lost.
- Use [Switch](/components/switch) for settings that apply immediately, and
  [Checkbox](/components/checkbox) for choices saved with a form.
- Move rarely used actions into a [Dropdown Menu](/components/dropdown-menu) instead of a long row
  of buttons.

## Layout

- Do not put cards inside cards. Inside a [Card](/components/card), group with spacing, a heading,
  or a [Divider](/components/divider).
- Not everything needs a card. Use one for a distinct group or a clickable item.
- Let the content decide the structure. Do not add a stats row, a feature grid, or an FAQ because
  pages usually have one.
- Vary spacing on purpose: tight within a group, wider between groups.
- Use the built-in mobile behavior described in [Responsive & mobile](/guide/responsive). Do not
  build separate mobile components.

## Styling

- Use [design tokens](/guide/theming) for color, spacing, type, radius, and shadow. Do not hardcode
  values that a token covers.
- Keep the accent color for the primary action, the current selection, and links.
- Use status colors only for status.
- Do not add gradients, glass blur, glow, or background patterns as decoration.
- Use an icon only when it helps someone recognize something. Do not put one on every heading or
  card, and do not use emoji as icons.

## Content

- Never invent statistics, testimonials, customer logos, or ratings and present them as real. Mark
  sample data as sample data.
- Write short, specific copy. Cut filler such as "Everything you need in one place" or "Manage your
  settings with ease".
- Do not add an eyebrow, badge, or tagline unless it carries information.

## Check before finishing

1. Read every description. Would anyone miss it? If not, delete it.
2. Does anything needed to finish a task appear only in a tooltip?
3. Is there one clear primary action per view?
4. Did you hand-build something JLDS already ships?
5. Are the empty, loading, and error states covered?
6. Does it work at 375px wide, by touch, and by keyboard?

Some of these rules are adapted from [anti-slop](https://github.com/miqdadbadjuber/anti-slop).
