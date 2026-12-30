# Components

66 components. Every one works in HTML, Vue, and React, ships its own `.jl-*` CSS classes built on
the [design tokens](/guide/theming), and doesn't need Tailwind.

The last column says how a component behaves on small screens. For the details, see
[Responsive & mobile](/guide/responsive).

- **Responsive** reflows, goes full-width, and grows its touch targets, but keeps the same shape and
  behavior.
- **Adaptive** also changes how it works on a phone. Overlays dock to the bottom as sheets, the
  navigation collapses into a slide-in drawer, and inputs hand off to the native mobile picker.

## Actions

| Component | What it's for | On small screens |
|---|---|---|
| [Button](/components/button) | Primary action control | Responsive |
| [Icon Button](/components/icon-button) | A square, label-less button for toolbar/inline icon actions | Responsive |
| [Toggle](/components/toggle) | A single pressable on/off button (text and/or icon). ToggleGroup adds single/multiple select | Same at every size |
| [Segmented Control](/components/segmented-control) | Compact single-select toggle for 2-5 mutually exclusive options, with a sliding thumb | Responsive |
| [Toolbar](/components/toolbar) | Action bar that folds what doesn't fit into a “More” menu | Adaptive |

## Forms

| Component | What it's for | On small screens |
|---|---|---|
| [Field](/components/field) | Labelled wrapper for a form control, with hint and error slots | Responsive |
| [Input](/components/input) | Single-line text field with optional leading icon and trailing content | Responsive |
| [Textarea](/components/textarea) | Multi-line text field | Responsive |
| [Number Input](/components/number-input) | Numeric field with −/+ steppers and min/max limits | Responsive |
| [OTP Input](/components/otp-input) | One-time code field with paste and SMS autofill | Responsive |
| [Select](/components/select) | Styled native dropdown | Adaptive |
| [Combobox](/components/combobox) | Searchable select: single or multiple, creatable, and async | Adaptive |
| [Date Picker](/components/date-picker) | A button that opens a calendar, plus a standalone Calendar | Adaptive |
| [Time Picker](/components/time-picker) | A button that opens hour and minute wheels | Adaptive |
| [Wheel](/components/wheel) | A column that scrolls and snaps to one value. The pickers install it for you | Responsive |
| [Checkbox](/components/checkbox) | On/off choice saved with a form | Responsive |
| [Radio Group](/components/radio-group) | Choose one option from a visible list | Responsive |
| [Switch](/components/switch) | Instant on/off toggle for settings that apply immediately (no separate save) | Responsive |
| [Slider](/components/slider) | Numeric slider with one value or a min–max range | Same at every size |
| [Rating](/components/rating) | Stars for showing or capturing a score | Same at every size |
| [File Upload](/components/file-upload) | Drag-and-drop area with a list of selected files | Same at every size |

## Overlays

| Component | What it's for | On small screens |
|---|---|---|
| [Dialog](/components/dialog) | Centered modal window | Adaptive |
| [Drawer](/components/drawer) | A panel that slides in from an edge | Adaptive |
| [Popover](/components/popover) | A floating panel anchored to a trigger | Adaptive |
| [Dropdown Menu](/components/dropdown-menu) | A trigger that opens a floating list of actions | Adaptive |
| [Context Menu](/components/context-menu) | Actions on right-click or long press | Adaptive |
| [Tooltip](/components/tooltip) | Hover/focus hint that wraps a single trigger element | Adaptive |
| [Command Palette](/components/command-palette) | A ⌘K launcher with fuzzy search and grouped results | Same at every size |
| [Anchored Popup](/components/anchored-popup) | Positioning primitive that keeps a popup from being clipped. The overlays install it for you | Adaptive |

## Navigation

| Component | What it's for | On small screens |
|---|---|---|
| [Sidebar](/components/sidebar) | App navigation that can collapse to an icon rail | Adaptive |
| [Bottom Nav](/components/bottom-nav) | Fixed tab bar for phones, the counterpart to Sidebar | Adaptive |
| [Tabs](/components/tabs) | Horizontal section switcher | Responsive |
| [Link](/components/link) | Text link for sentences, or a quiet one that stands alone | Responsive |
| [Breadcrumb](/components/breadcrumb) | Hierarchical location trail | Responsive |
| [Pagination](/components/pagination) | Page navigation for tables and lists | Responsive |
| [Stepper](/components/stepper) | Progress through an ordered sequence of steps | Responsive |

## Data display

| Component | What it's for | On small screens |
|---|---|---|
| [Table](/components/table) | Data table with sorting, row selection, and numeric alignment | Responsive |
| [Responsive Table](/components/responsive-table) | Data table that renders as a real table on wide containers and stacks into key/value cards when it narrows | Adaptive |
| [Chart](/components/chart) | Area, line, or bar chart with no dependencies | Responsive |
| [Stat](/components/stat) | A metric tile: label, large value, and an optional trend | Responsive |
| [Timeline](/components/timeline) | A vertical feed of events | Same at every size |
| [Tree View](/components/tree-view) | Nested, expandable tree for files or navigation | Same at every size |
| [Item](/components/item) | A list row: media, title, description, and a value or control | Responsive |
| [Description List](/components/description-list) | Label and value pairs, in aligned columns or with values on the right | Same at every size |
| [Swipe Row](/components/swipe-row) | List row whose actions show on swipe or hover | Adaptive |
| [Avatar](/components/avatar) | User image that falls back to initials, with a status dot | Same at every size |
| [Badge](/components/badge) | Compact status or metadata label | Same at every size |
| [Tag](/components/tag) | Removable or selectable pill for filters and tokens | Same at every size |
| [Kbd](/components/kbd) | A keyboard key cap for shortcut hints | Same at every size |
| [Snippet](/components/snippet) | Copyable code, inline or as a block | Same at every size |

## Feedback

| Component | What it's for | On small screens |
|---|---|---|
| [Alert](/components/alert) | Inline callout for status messaging | Same at every size |
| [Banner](/components/banner) | Full-width announcement bar | Same at every size |
| [Toast](/components/toast) | Short-lived notifications you call from anywhere | Same at every size |
| [Progress](/components/progress) | Linear progress bar, with a known or unknown duration | Same at every size |
| [Spinner](/components/spinner) | Circular loading indicator for small, local waits | Same at every size |
| [Skeleton](/components/skeleton) | Loading placeholder with a soft shimmer | Same at every size |
| [Empty State](/components/empty-state) | Placeholder for a zero or blank view, with optional icon, copy, and actions | Same at every size |

## Layout

| Component | What it's for | On small screens |
|---|---|---|
| [App Shell](/components/app-shell) | Product layout: sidebar, sticky header, and scrolling content | Adaptive |
| [Page Header](/components/page-header) | Page heading with breadcrumb, description, actions, and tabs | Responsive |
| [Card](/components/card) | Primary surface container with flat/raised/floating elevation | Responsive |
| [Accordion](/components/accordion) | Collapsible sections | Same at every size |
| [Collapsible](/components/collapsible) | A single show/hide region with a trigger | Same at every size |
| [Carousel](/components/carousel) | Swipeable slides with page dots and arrows | Adaptive |
| [Resizable](/components/resizable) | Draggable split panes (horizontal or vertical) with a handle between each panel | Responsive |
| [Scroll Area](/components/scroll-area) | A scroll container with a themed thin scrollbar and optional edge fade masks | Same at every size |
| [Divider](/components/divider) | A thin rule separating content | Same at every size |

In a React or Vue project, run `npx @jarooda/jlds list` to see what you can add. See
[CLI: list](/cli/list). For HTML, see [HTML](/guide/vanilla-html).
