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
- Name the one thing the visitor came to do. That decides what leads the screen and what can move
  behind a menu, tab, or [Collapsible](/components/collapsible).
- Know which kind of screen it is. In an **app screen** (dashboard, settings, table, form), familiar
  beats original: standard navigation, standard controls, and the same component for the same job on
  every screen. A **landing page** has more freedom in composition, but the offer and its main action
  must still be clear at first glance.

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
- Use the same word for the same thing everywhere. If the button says "Archive", the toast says
  "Archived".
- If an action can be undone, do it right away and offer Undo in a [Toast](/components/toast). If it
  can't, confirm in a [Dialog](/components/dialog) that names what will be lost, with the action on
  the button.
- Do not reach for a Dialog first. Edit inline, expand in place, or use a page or
  [Drawer](/components/drawer) unless the task really needs to interrupt.
- While an action runs, disable its button and show progress, so it can't be sent twice.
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
- Do not build a page out of same-size icon + heading + text cards.
- Vary spacing on purpose: tight within a group, wider between groups, and more space above a heading
  than below it.
- Squint at the screen. The most important element, the second, and the main groups should still
  stand out in that order.
- Keep paragraphs to about 65–75 characters per line. Tables and dense data can run wider.
- Use the built-in mobile behavior described in [Responsive & mobile](/guide/responsive). Do not
  build separate mobile components.

## Styling

- Use [design tokens](/guide/theming) for color, spacing, type, radius, and shadow. Do not hardcode
  values that a token covers.
- Keep the accent color for the primary action, the current selection, and links.
- Use status colors only for status, and pair them with text or an icon. Color alone is not enough.
- Text people need to read uses `--text-primary` or `--text-secondary`. `--text-tertiary` is too
  faint for that on JLDS surfaces, so keep it for text nobody has to read.
- Do not add gradients, gradient text, glass blur, glow, or background patterns as decoration.
- Do not put a colored bar down one side of a card or callout. Use a full border, a tint, or an icon.
- Use the monospace font for code, IDs, and data, not to look technical.
- Motion shows a change of state, nothing else. Use the `--duration-*` and `--ease-*` tokens, respect
  `prefers-reduced-motion`, and do not animate the page in on load.
- Use an icon only when it helps someone recognize something. Do not put one on every heading or
  card, and do not use emoji as icons.

## Content

- Never invent statistics, testimonials, customer logos, or ratings and present them as real. Mark
  sample data as sample data.
- Write short, specific copy. Cut filler such as "Everything you need in one place" or "Manage your
  settings with ease".
- Leave out the eyebrow, the small label above a heading. Do not add section numbers (01, 02, 03)
  unless the order matters, or a badge or tagline that carries no information.
- Use a [Chart](/components/chart), sparkline, or [Progress](/components/progress) only for real data
  that helps a decision, not to fill space.

## States and real data

- **Loading:** use a [Skeleton](/components/skeleton) shaped like the content. Keep
  [Spinner](/components/spinner) for small, local waits. Never fake progress.
- **Empty:** first use, no search results, no permission, and failed to load are different states.
  Say which one it is and give the next useful action.
- **Errors:** say what failed and how to fix it, next to where it happened. Offer a retry, keep what
  the user typed, and never lead with an error code.
- **Real content:** try a very long name, a zero, a huge number, and hundreds of rows. Text must wrap
  or truncate without breaking the layout. Leave room for longer translations.

## Check before finishing

Look at the rendered screen, not only the code.

1. Read every description. Would anyone miss it? If not, delete it.
2. Does anything needed to finish a task appear only in a tooltip?
3. Is there one clear primary action per view?
4. Did you hand-build something JLDS already ships?
5. Are the empty, loading, and error states covered?
6. Does it hold up with long text and no data?
7. Does it work at 375px wide, by touch, and by keyboard with a visible focus ring?
8. Is all text readable in both light and dark themes, if the product uses both?

Some of these rules are adapted from [anti-slop](https://github.com/miqdadbadjuber/anti-slop) and
[impeccable](https://github.com/pbakaus/impeccable).
