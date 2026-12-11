# Dolingo UI

English · [简体中文](README.zh-CN.md)

An MIT-licensed React component registry built on shadcn/ui's Base UI Maia primitives. Grass-green actions, sky-blue focus rings and cool gray surfaces carry through light and dark modes. Buttons have rounded corners and a raised edge. The registry contains 57 UI modules, a locale provider and mobile breakpoint hook and a shared theme.

[Website](https://lenuxo.github.io/dolingo-ui/) · [Component catalog](https://lenuxo.github.io/dolingo-ui/#/components) · [Installation guide](https://lenuxo.github.io/dolingo-ui/#/guide)

## Install

Use a React project initialized for shadcn/ui with Tailwind CSS v4. The components use Base UI and Lucide. To install the composite input and its dependencies from the tagged release:

```sh
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.6.0/public/r/input-group.json
```

For short commands, merge this entry into the consuming project's `components.json`:

```json
{
  "registries": {
    "@dolingo": "https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.6.0/public/r/{name}.json"
  }
}
```

```sh
pnpm dlx shadcn@latest add @dolingo/button
```

Each UI item installs the shared theme, which sets global shadcn color variables and radius for light and dark modes. Existing components using these variables also change appearance. The CLI writes source into your configured UI and hooks directories; review its prompts for existing files. Use the standard shadcn base stylesheet and dark-mode class in the consuming app. Tooltip and toast consumers mount TooltipProvider and Toaster where needed.

The theme installs Noto Sans SC Black via a self-hosted, Unicode-split font package. Set the document language to `zh-CN` for Chinese headings and `font-extrabold` or `font-black` text. For custom titles, use `dolingo-display`. Set `--dolingo-font-sans` to match a custom app font stack.

To upgrade the typography in an existing project, point `@dolingo` at v0.6.0 and run `pnpm dlx shadcn@latest add @dolingo/theme`.

## Language

The gallery switches between English and Simplified Chinese and remembers your choice. Install `@dolingo/use-dolingo-locale` to set the language of built-in control labels and the calendar. The provider accepts `en` (default) or `zh-CN`. Your application supplies its own content.

```tsx
import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>
```

## Badge and disclosure examples

The bilingual gallery includes Badge variants, icon placement, loading, custom colors, and long labels. Render a link with `render={<a href="…" />}` and place `data-icon="inline-start"` or `data-icon="inline-end"` on the icon for spacing. Accordion examples cover single and multiple expansion, separate borders, card nesting, and disabled items. Collapsible examples include a nested file tree and settings with preserved form state. Put panel padding inside `CollapsibleContent` so the outer panel can collapse to zero height.

## Hover cards, tooltips and notifications

The gallery shows physical and logical popup sides, a hover card inside a dialog, and tooltips with long text, shortcuts, links or a disabled control. Give an icon-only trigger an accessible name. To explain a disabled button, put the tooltip trigger on a focusable wrapper around the button.

Install `@dolingo/sonner` for Toast and mount `Toaster` once. Use the usual `toast()`, `toast.success()` or `toast.promise()` calls from `sonner`. The gallery shows dismissible notifications, an undo action and both async outcomes.

## Textarea, spinner, slider and separator

Textarea grows with its content and uses the same field colors, focus ring and raised edge as Input. The gallery covers labels, hints, validation and disabled fields. Spinner supports size overrides through `className`, pauses animation for reduced motion and can be hidden from assistive technology with `aria-hidden` when nearby text already announces the loading state.

Pass a number to Slider for one thumb or an array for a range. Use `getAriaLabel` to name each thumb and `getAriaValueText` when the value needs units. Separator supports both orientations. Pass `decorative` when the line only adds visual separation, such as between links in an already labeled navigation group.

## Select, scroll area, popover and pagination

Select wraps long option text and keeps the menu within the viewport. The gallery includes groups, multiple selection, item alignment, validation, and a select inside a dialog. Set Scroll Area's `orientation` to `horizontal` or `both` to add a horizontal scrollbar. Pass labels and other viewport attributes through `viewportProps`.

Popover supports physical and logical placement, alignment, viewport collision padding, and `PopoverClose`. Pagination uses `aria-current="page"` for the active link. Pass `disabled` to disable a page link, such as Previous on the first page. Links still support regular URLs and browser navigation.

## Sheet and table

Sheet supports all four viewport edges and respects reduced motion. Put long content in `SheetBody` to scroll it between the header and footer. Use `showCloseButton={false}` to hide the top-right control when the panel provides its own `SheetClose`.

Table uses native table semantics and a horizontally scrollable wrapper. Give wide tables a labeled keyboard scroll target with `containerProps={{ role: "region", tabIndex: 0, "aria-label": "…" }}`. The gallery includes captions, totals, selected rows, row menus, selects, and editable quantities.

## Questionnaire

```sh
pnpm dlx shadcn@latest add @dolingo/questionnaire
```

Pass a list of questions with stable IDs and options with unique values for each question. Set `multiple` for a checkbox question, `optional` to expose Skip, `other` to offer a free-text alternative, or `disabled` on an unavailable option. Previous preserves answers. The component validates each step, shows a summary on completion, and calls `onComplete` with one typed answer per question in order, including explicit skips. Set a React `key` when replacing one questionnaire with another.

Use `variant="card"` for the card layout or render the component inside a Dialog. Letter or number shortcuts work while focus is inside the choices. Use `shortcutKeys="none"` to hide them. The gallery includes both layouts, a dialog, a question without description, and a disabled option.

## Progress

Progress uses a 16px rounded track and fill by default. Pair `ProgressLabel` with `ProgressValue` for a visible label and value. Pass `max` for a custom range and provide matching accessible value text when displaying units. Pass `value={null}` for progress without a known total. The fill respects reduced-motion preferences. The bilingual gallery includes a slider-driven bar and a pausable upload simulation.

## Supported components

The v0.6.0 release includes the following 57 UI modules. Use each ID after `@dolingo/`, for example `pnpm dlx shadcn@latest add @dolingo/calendar`.

| Category | Installable component IDs |
| --- | --- |
| Actions | `button`, `button-group`, `toggle`, `toggle-group` |
| Forms and selection | `calendar`, `checkbox`, `combobox`, `field`, `input`, `input-group`, `input-otp`, `label`, `native-select`, `questionnaire`, `radio-group`, `select`, `slider`, `switch`, `textarea` |
| Navigation and menus | `breadcrumb`, `command`, `context-menu`, `dropdown-menu`, `menubar`, `navigation-menu`, `pagination`, `sidebar`, `tabs` |
| Dialogs and overlays | `alert-dialog`, `dialog`, `drawer`, `hover-card`, `popover`, `sheet`, `tooltip` |
| Content and data | `aspect-ratio`, `avatar`, `badge`, `card`, `carousel`, `chart`, `code-block`, `empty`, `item`, `kbd`, `marker`, `table` |
| Layout and disclosure | `accordion`, `collapsible`, `resizable`, `scroll-area`, `separator` |
| Status and feedback | `alert`, `progress`, `skeleton`, `sonner`, `spinner` |

The registry also provides `@dolingo/theme` (shared design tokens) and `@dolingo/use-mobile` (mobile breakpoint hook). For toast notifications, install `@dolingo/sonner` and mount its `Toaster` once in your application.

## Native Select, Navigation Menu, Marker, and Calendar

- **Native Select** uses the system option picker. Use `NativeSelectOptGroup` for grouping, `size="sm"` for a 44px field, and `aria-invalid` with a linked error message for validation.
- **Navigation Menu** supports triggers that open panels and links that navigate directly. Set `active` on the current link and `closeOnClick` on panel links that stay on the same page.
- **Marker** provides `MarkerIcon` and `MarkerContent` for compact activity rows. Use `variant="border"` for a bottom divider or `variant="separator"` for an inline rule. Pass a link or button via `render` for interactive rows. Add `shimmer` to `MarkerContent` for a status in progress and `role="status"` to the row to announce updates. The effect follows reduced-motion preferences.
- **Calendar** supports single dates, multiple dates, ranges, week numbers, and disabled dates. Use `captionLayout="dropdown"` for month and year controls, and pass `locale` or use `DolingoLocaleProvider` to localize it. Compose with `CalendarDayButton` when adding content such as a price to a date.

## Button

Use `variant` to choose a treatment and `size` to set its height. Mark leading or trailing SVGs with `data-icon="inline-start"` or `data-icon="inline-end"`. For icon-only actions, use an `icon` size and provide an `aria-label`. Set `aria-invalid={true}` to show the invalid border and ring. The gallery shows all combinations.

### Color roles

| Role | Tokens |
| --- | --- |
| Primary actions | `--primary`, `--primary-foreground`, `--dolingo-button-edge` |
| Secondary surfaces | `--secondary`, `--secondary-foreground` |
| Secondary buttons | `--spark-blue` through `--dolingo-action-blue`, with `--dolingo-action-blue-foreground` and `--dolingo-blue-edge` |
| Blue text on a neutral surface | `--dolingo-link-blue` |
| Structural dividers, control boundaries, focus | `--border`, `--input`, `--ring` |
| Errors and destructive buttons | `--destructive` for text and validation, `--dolingo-danger-fill` and `--dolingo-danger-ink` for the filled button |

The light and dark palettes follow the reference hues. Primary green in light mode, blue link text, control boundaries, focus and light-mode error text are adjusted for contrast. The Secondary button uses dark text on Spark Blue.

## Code Block

Install with `pnpm dlx shadcn@latest add @dolingo/code-block`. Pass source as `code` and optionally set `language` for syntax highlighting. Use `showLineNumbers` and `startLine` to label lines. `lineStates` marks added, removed, or highlighted lines using one-based source positions. Use `wrapToggle`, `copy`, or `downloadName` to add header actions. `collapsedHeight` and `maxHeight` are in pixels. Pass `ansi` to display basic ANSI colors and copy or download the text with escape sequences removed.

## Skeleton

Skeleton uses the muted surface color and an 18px radius. Set dimensions and override the radius through `className`, such as `size-10 rounded-full` for an avatar. Skeleton is hidden from assistive technology and uses a static fill when reduced motion is requested. Use `aria-busy` on the region that is loading.

## Card

Card uses 24px spacing by default and 16px with `size="sm"`. Set `--card-spacing` on the root to customize section gaps and padding. Use `px-0` on `CardContent` for edge-to-edge content, `border-b` on `CardHeader` or `border-t` on `CardFooter` to add a divider. Place `CardMedia` first or last to make an image reach that edge.

## Button Group

Place components directly in `ButtonGroup` to join their edges. Use `ButtonGroupText` for labels or live values and `orientation="vertical"` to stack controls. Nested groups retain their own corners and have a gap between them. A grouped Select trigger matches the 48px default or 40px small button height.

## Checkbox

Pair `Checkbox` with a visible label or provide an accessible name. Use `checked` and `onCheckedChange` to control selection, `indeterminate` for partial selection, `disabled` to disable interaction, and `aria-invalid={true}` to mark a validation error. The gallery shows partial selection in the table header.

## Radio Group

Give the group an accessible name and associate each `RadioGroupItem` with a label. Arrow keys move between options. Pass `disabled` to lock the entire group or an individual option, and `aria-invalid={true}` on the group or item to show validation styling.

## Command

Use `Command` inline or put it inside `CommandDialog`. Pass a button through `trigger` to open the dialog and restore focus on close. Use `CommandGroup`, `CommandSeparator` and `CommandEmpty` to organize results. `CommandShortcut` displays a shortcut label. Handle its key combination in your application.

## Dialog

Use `DialogTitle` and `DialogDescription` to label the panel. Place `DialogBody` directly between `DialogHeader` and `DialogFooter` so long content scrolls while the actions stay visible. Give text-only scrolling regions a label and `tabIndex={0}` for keyboard scrolling. Use `showCloseButton={false}` on `DialogContent` to hide the corner icon, and add a closing action with `DialogClose` or `<DialogFooter showCloseButton />`.

## Drawer

Use `swipeDirection` for the opening edge and `showSwipeHandle` to expose a drag handle. Give the drawer a `DrawerTitle` and a visible `DrawerClose` action. Place `DrawerBody` between the header and footer for independent scrolling. Use `p-0` on the body for edge-to-edge content. Set the width or height with a class on `DrawerContent`. For vertical drawers with `snapPoints`, keep essential actions in the visible area of the smallest snap point. Use `modal={false}` when the page should stay interactive.

## Input, Input Group, and Input OTP

Use the native input `type`, associate a label, and use `aria-describedby` for help or error text. Set `aria-invalid` on the field to apply the error border and ring.

Use `InputGroupAddon` with `inline-start`, `inline-end`, `block-start`, or `block-end`. Place `InputGroupInput` or `InputGroupTextarea` inside the group so its focus and disabled states style the outer frame. Pass `disabled` to any addon button that should be unavailable.

In `InputOTP`, match the number of slots to `maxLength`, and set `aria-invalid` on the single input to mark all groups. Use `pattern` to restrict accepted characters and `pasteTransformer` to normalize copied codes, such as removing spaces or hyphens.

## Select and Switch

Use `SelectTrigger` with a visible label or accessible name. The default and standalone small trigger are 48px and 44px tall. A small trigger in `ButtonGroup` aligns with a 40px button. Use `SelectContent` with `alignItemWithTrigger={false}` to position the popup on a chosen side. Pair `Switch` with a label and use `checked` and `onCheckedChange` for controlled state.

## Tabs, Toggle, and Toggle Group

Use `TabsList` with `variant="line"` for underlined tabs. Set `orientation="vertical"` on `Tabs` or `ToggleGroup` for vertical layout and Up/Down navigation. Use `defaultPressed` or `pressed` for a standalone toggle, and `multiple` on a group where several items can be pressed. For joined outline items set `spacing={0}`. Give icon-only controls an accessible name.

## Item and Label

Compose `Item` with media, content, and actions. Use `variant` and `size` to pick the surface and density. For a clickable row, pass an anchor or button through `render`. When the row has its own link and action button, place them in `ItemContent` and `ItemActions` as siblings. Give direct entries in `ItemGroup` list-item semantics.

Link a `Label` to a checkbox, input, or textarea through `htmlFor` and the control's `id`. Disable the control with `disabled`. Set `data-disabled="true"` on its `Field` or on the label to dim a label that precedes the control.

## Field and Empty

Pair `FieldLabel` with the control using `htmlFor` and `id`. Associate help and error text through `aria-describedby`. Style an invalid field with `data-invalid` on `Field` and `aria-invalid` on the control. Use `orientation="responsive"` inside a `FieldGroup` to switch to a horizontal layout once the group is wide enough. `FieldError` accepts one message or a list of error objects.

Compose `EmptyHeader` with a title, description, and optional media. Put recovery actions or search inside `EmptyContent`. Add `border` for a dashed outline, or `bg-muted` for a tinted surface.

## Development

```sh
npm ci
npm run dev:preview
```

Edit components in `src/components/ui` and theme tokens and item metadata in `registry.json`. The build writes installable items to `public/r`. Commit the generated files with the source. When cutting a new release, update the registry dependency URLs and installation examples to the new tag before rebuilding. Keep release tags immutable.

See [the registry catalog](registry.json), [license](LICENSE) and [upstream attribution](NOTICE.md).

Build the registry with `npm run build` and the Pages site with `npm run build:preview`.

If the typography package changes, install its pinned font dependency with `npm install --prefix packages/typography --no-package-lock`, generate the face declarations with `node packages/typography/font-faces.mjs`, and pack it with `npm pack ./packages/typography`. Upload the archive to the tagged GitHub release and set the theme item’s dependency URL to that asset before building the registry.
