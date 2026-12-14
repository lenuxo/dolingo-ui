# Dolingo UI v0.10.0 · Component reference

Choose components for the requested task from the index. Each entry includes setup, public exports and a working example. Install only what you need. Examples are standalone files.

Follow project conventions and preserve local changes. Flag incompatibilities before migrating the app.

| Category | Components |
| --- | --- |
| Actions | `button`, `button-group`, `toggle`, `toggle-group` |
| Forms & selection | `calendar`, `checkbox`, `combobox`, `field`, `input`, `input-group`, `input-otp`, `label`, `native-select`, `questionnaire`, `radio-group`, `select`, `slider`, `switch`, `textarea` |
| Navigation & menus | `breadcrumb`, `command`, `context-menu`, `dropdown-menu`, `menubar`, `navigation-menu`, `pagination`, `sidebar`, `tabs` |
| Overlays | `alert-dialog`, `dialog`, `drawer`, `sheet`, `hover-card`, `popover`, `tooltip` |
| Content & data | `aspect-ratio`, `avatar`, `badge`, `card`, `carousel`, `chart`, `code-block`, `empty`, `item`, `kbd`, `marker`, `table` |
| Layout & disclosure | `accordion`, `collapsible`, `resizable`, `scroll-area`, `separator` |
| Status & feedback | `alert`, `progress`, `skeleton`, `sonner`, `spinner` |
| Mascots & branding | `doo`, `doo-lesson`, `brand-logo` |

The setup walkthrough uses Button. Substitute the required component ID for your task.

## Prepare your project

Use React, Tailwind CSS v4 and shadcn’s CSS variable theme. Dolingo UI uses Base UI. Check package.json, the lockfile, global CSS and aliases. Keep the project’s package manager.

Initialize from the app root only if components.json is missing. Replace pnpm dlx with npx for npm or bunx for Bun.

```sh
pnpm dlx shadcn@latest init --base base
```

[shadcn Vite guide](https://ui.shadcn.com/docs/installation/vite)

## Configure the registry

Merge this entry into registries in components.json. Preserve other settings and the literal {name} placeholder. The URL pins v0.10.0. Review any existing version before changing it.

```json
{
  "registries": {
    "@dolingo": "https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/{name}.json"
  }
}
```

Alternatively, configure with the CLI

```sh
pnpm dlx shadcn@latest registry add '@dolingo=https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/{name}.json'
```

## Install a component

Choose one command for your package manager. The CLI adds the source and dependencies. Review existing files with --diff and keep local edits. One command can add multiple components.

pnpm

```sh
pnpm dlx shadcn@latest add @dolingo/button
```

npm

```sh
npx shadcn@latest add @dolingo/button
```

bun

```sh
bunx --bun shadcn@latest add @dolingo/button
```

Alternatively, install directly from a URL

```sh
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/button.json
```

[Browse the catalog](https://lenuxo.github.io/dolingo-ui/#/components)

## Use the component

The source lives in your project. Adapt imports to aliases.ui in components.json. Add a client boundary where needed and localize example text.

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Button variant="secondary">Save changes</Button>
  )
}
```

[Try the component](https://lenuxo.github.io/dolingo-ui/#/components/button)

## Theme and language

Theme tokens go into the global stylesheet at tailwind.css in components.json. Add the dark class to the root for dark mode. Check existing components sharing those tokens and preserve custom colors.

For the theme alone, install it separately.

```sh
pnpm dlx shadcn@latest add @dolingo/theme
```

The theme self-hosts Noto Sans SC Black. Set lang="zh-CN" for Chinese headings, extra-bold text and dolingo-display elements.

Optionally install the locale helper. DolingoLocaleProvider supports en and zh-CN for built-in labels. Your app supplies its own text.

```sh
pnpm dlx shadcn@latest add @dolingo/use-dolingo-locale
```

```tsx
import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>
```

Wrap tooltips in TooltipProvider. Reuse an existing provider when available.

Toast uses the sonner registry ID. Mount Toaster once at the app root and trigger toast from sonner.

## Update and troubleshoot

Save local edits before upgrading, update the version in the registry URL, then inspect the diff.

```sh
pnpm dlx shadcn@latest add @dolingo/button --diff
```

**Keep your edits**

--overwrite replaces existing files. Only use it with explicit approval. Merge customizations manually.

Only after approving replacement

```sh
pnpm dlx shadcn@latest add @dolingo/button --overwrite
```

If @dolingo cannot be resolved, check registries and the {name} placeholder. Run from the app root or use --cwd to select an app.

[Browse releases](https://github.com/lenuxo/dolingo-ui/releases)

## Actions

Buttons, grouped actions, and toggles.

### Button · `button`

**Exports** `Button`, `buttonVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/button
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/button.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/button)

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Button variant="secondary">Save changes</Button>
  )
}
```

### Button Group · `button-group`

**Exports** `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/button-group
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/separator, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/button-group.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/button-group)

```tsx
import { ButtonGroup } from "@/components/ui/button-group"

export function Example() {
  return (
    <ButtonGroup aria-label="History"><button>Undo</button><button>Redo</button></ButtonGroup>
  )
}
```

### Toggle · `toggle`

**Exports** `Toggle`, `toggleVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/toggle
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/toggle.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/toggle)

```tsx
import { Toggle } from "@/components/ui/toggle"

export function Example() {
  return (
    <Toggle aria-label="Bold">B</Toggle>
  )
}
```

### Toggle Group · `toggle-group`

**Exports** `ToggleGroup`, `ToggleGroupItem`

```sh
pnpm dlx shadcn@latest add @dolingo/toggle-group
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme, @dolingo/toggle

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/toggle-group.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/toggle-group)

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Example() {
  return (
    <ToggleGroup aria-label="Alignment"><ToggleGroupItem value="left">Left</ToggleGroupItem><ToggleGroupItem value="right">Right</ToggleGroupItem></ToggleGroup>
  )
}
```

## Forms & selection

Inputs, selection, validation, and questionnaires.

### Calendar · `calendar`

**Exports** `Calendar`, `CalendarDayButton`

```sh
pnpm dlx shadcn@latest add @dolingo/calendar
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, react-day-picker@^10.0.2, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/calendar.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/calendar)

```tsx
import { Calendar } from "@/components/ui/calendar"

export function Example() {
  return (
    <Calendar mode="single" />
  )
}
```

### Checkbox · `checkbox`

**Exports** `Checkbox`

```sh
pnpm dlx shadcn@latest add @dolingo/checkbox
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/checkbox.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/checkbox)

```tsx
import { Checkbox } from "@/components/ui/checkbox"

export function Example() {
  return (
    <label><Checkbox name="updates" /> Email updates</label>
  )
}
```

### Combobox · `combobox`

**Exports** `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxEmpty`, `ComboboxSeparator`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTrigger`, `ComboboxValue`, `useComboboxAnchor`

```sh
pnpm dlx shadcn@latest add @dolingo/combobox
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/input-group, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/combobox.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/combobox)

```tsx
import { Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem } from "@/components/ui/combobox"

export function Example() {
  return (
    <Combobox items={["Paris", "Tokyo"]}>
      <ComboboxInput aria-label="City" />
      <ComboboxContent>
        <ComboboxEmpty>No matches</ComboboxEmpty>
        <ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Field · `field`

**Exports** `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle`

```sh
pnpm dlx shadcn@latest add @dolingo/field
```

**Direct dependencies managed by the CLI** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/label, @dolingo/separator, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/field.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/field)

```tsx
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"

export function Example() {
  return (
    <Field><FieldLabel htmlFor="email">Email</FieldLabel><input type="email" id="email" /><FieldDescription>Used for receipts.</FieldDescription></Field>
  )
}
```

### Input · `input`

**Exports** `Input`

```sh
pnpm dlx shadcn@latest add @dolingo/input
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/input)

```tsx
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <Input aria-label="Email" type="email" placeholder="you@example.com" />
  )
}
```

### Input Group · `input-group`

**Exports** `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`

```sh
pnpm dlx shadcn@latest add @dolingo/input-group
```

**Direct dependencies managed by the CLI** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/button, @dolingo/input, @dolingo/textarea, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input-group.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/input-group)

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function Example() {
  return (
    <InputGroup><InputGroupAddon>https://</InputGroupAddon><InputGroupInput aria-label="Domain" /></InputGroup>
  )
}
```

### Input OTP · `input-otp`

**Exports** `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`

```sh
pnpm dlx shadcn@latest add @dolingo/input-otp
```

**Direct dependencies managed by the CLI** cn@^0.5.2, input-otp@^1.5.0, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input-otp.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/input-otp)

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

export function Example() {
  return (
    <InputOTP maxLength={6} aria-label="Verification code">
      <InputOTPGroup>{Array.from({ length: 6 }, (_, i) => <InputOTPSlot index={i} key={i} />)}</InputOTPGroup>
    </InputOTP>
  )
}
```

### Label · `label`

**Exports** `Label`

```sh
pnpm dlx shadcn@latest add @dolingo/label
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/label.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/label)

```tsx
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <Label>Email <input type="email" /></Label>
  )
}
```

### Native Select · `native-select`

**Exports** `NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption`

```sh
pnpm dlx shadcn@latest add @dolingo/native-select
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/native-select.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/native-select)

```tsx
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export function Example() {
  return (
    <NativeSelect aria-label="Language"><NativeSelectOption value="en">English</NativeSelectOption><NativeSelectOption value="zh-CN">中文</NativeSelectOption></NativeSelect>
  )
}
```

### Questionnaire · `questionnaire`

**Exports** `Questionnaire`, `type QuestionnaireAnswer`, `type QuestionnaireOption`, `type QuestionnaireProps`, `type QuestionnaireQuestion`

```sh
pnpm dlx shadcn@latest add @dolingo/questionnaire
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/card, @dolingo/input, @dolingo/kbd, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/questionnaire.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/questionnaire)

```tsx
import { Questionnaire } from "@/components/ui/questionnaire"

export function Example() {
  return (
    <Questionnaire questions={[{
      id: "pace", title: "Choose your pace",
      options: [{ value: "slow", label: "Slow" }, { value: "fast", label: "Fast" }]
    }]} onComplete={answers => console.log(answers)} />
  )
}
```

### Radio Group · `radio-group`

**Exports** `RadioGroup`, `RadioGroupItem`

```sh
pnpm dlx shadcn@latest add @dolingo/radio-group
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/radio-group.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/radio-group)

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Example() {
  return (
    <RadioGroup aria-label="Plan" defaultValue="free"><label><RadioGroupItem value="free" /> Free</label><label><RadioGroupItem value="pro" /> Pro</label></RadioGroup>
  )
}
```

### Select · `select`

**Exports** `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`

```sh
pnpm dlx shadcn@latest add @dolingo/select
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/select.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/select)

```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

export function Example() {
  return (
    <Select defaultValue="blue">
      <SelectTrigger aria-label="Color"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="blue">Blue</SelectItem><SelectItem value="green">Green</SelectItem></SelectContent>
    </Select>
  )
}
```

### Slider · `slider`

**Exports** `Slider`

```sh
pnpm dlx shadcn@latest add @dolingo/slider
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/slider.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/slider)

```tsx
import { Slider } from "@/components/ui/slider"

export function Example() {
  return (
    <Slider aria-label="Volume" defaultValue={50} max={100} />
  )
}
```

### Switch · `switch`

**Exports** `Switch`

```sh
pnpm dlx shadcn@latest add @dolingo/switch
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/switch.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/switch)

```tsx
import { Switch } from "@/components/ui/switch"

export function Example() {
  return (
    <Switch aria-label="Notifications" defaultChecked />
  )
}
```

### Textarea · `textarea`

**Exports** `Textarea`

```sh
pnpm dlx shadcn@latest add @dolingo/textarea
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/textarea.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/textarea)

```tsx
import { Textarea } from "@/components/ui/textarea"

export function Example() {
  return (
    <Textarea aria-label="Notes" placeholder="Add notes" />
  )
}
```

## Navigation & menus

Move between pages, commands, and menus.

### Breadcrumb · `breadcrumb`

**Exports** `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`

```sh
pnpm dlx shadcn@latest add @dolingo/breadcrumb
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/breadcrumb.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/breadcrumb)

```tsx
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb"

export function Example() {
  return (
    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
  )
}
```

### Command · `command`

**Exports** `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`

```sh
pnpm dlx shadcn@latest add @dolingo/command
```

**Direct dependencies managed by the CLI** cmdk@^1.1.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/dialog, @dolingo/input-group, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/command.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/command)

```tsx
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command"

export function Example() {
  return (
    <Command><CommandInput placeholder="Search" /><CommandList><CommandEmpty>No results</CommandEmpty><CommandItem>Settings</CommandItem></CommandList></Command>
  )
}
```

### Context Menu · `context-menu`

**Exports** `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuRadioGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/context-menu
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/context-menu.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/context-menu)

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"

export function Example() {
  return (
    <ContextMenu><ContextMenuTrigger>Right-click here</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Copy</ContextMenuItem></ContextMenuContent></ContextMenu>
  )
}
```

### Dropdown Menu · `dropdown-menu`

**Exports** `DropdownMenu`, `DropdownMenuPortal`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`

```sh
pnpm dlx shadcn@latest add @dolingo/dropdown-menu
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/dropdown-menu.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/dropdown-menu)

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"

export function Example() {
  return (
    <DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
  )
}
```

### Menubar · `menubar`

**Exports** `Menubar`, `MenubarPortal`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarGroup`, `MenubarSeparator`, `MenubarLabel`, `MenubarItem`, `MenubarShortcut`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`

```sh
pnpm dlx shadcn@latest add @dolingo/menubar
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/dropdown-menu, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/menubar.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/menubar)

```tsx
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"

export function Example() {
  return (
    <Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New</MenubarItem></MenubarContent></MenubarMenu></Menubar>
  )
}
```

### Navigation Menu · `navigation-menu`

**Exports** `NavigationMenu`, `NavigationMenuContent`, `NavigationMenuIndicator`, `NavigationMenuItem`, `NavigationMenuLink`, `NavigationMenuList`, `NavigationMenuTrigger`, `navigationMenuTriggerStyle`, `NavigationMenuPositioner`

```sh
pnpm dlx shadcn@latest add @dolingo/navigation-menu
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/navigation-menu.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/navigation-menu)

```tsx
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"

export function Example() {
  return (
    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="/">Home</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  )
}
```

### Pagination · `pagination`

**Exports** `Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`

```sh
pnpm dlx shadcn@latest add @dolingo/pagination
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/pagination.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/pagination)

```tsx
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"

export function Example() {
  return (
    <Pagination><PaginationContent><PaginationItem><PaginationLink href="?page=1" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="?page=2">2</PaginationLink></PaginationItem></PaginationContent></Pagination>
  )
}
```

### Sidebar · `sidebar`

**Exports** `Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInput`, `SidebarInset`, `SidebarMenu`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubButton`, `SidebarMenuSubItem`, `SidebarProvider`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar`

```sh
pnpm dlx shadcn@latest add @dolingo/sidebar
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/input, @dolingo/separator, @dolingo/sheet, @dolingo/skeleton, @dolingo/theme, @dolingo/tooltip, @dolingo/use-mobile, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sidebar.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/sidebar)

```tsx
import { SidebarProvider, Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"

export function Example() {
  return (
    <SidebarProvider><Sidebar><SidebarContent>Navigation</SidebarContent></Sidebar><SidebarInset><SidebarTrigger /></SidebarInset></SidebarProvider>
  )
}
```

### Tabs · `tabs`

**Exports** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/tabs
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/tabs.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/tabs)

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export function Example() {
  return (
    <Tabs defaultValue="info">
      <TabsList><TabsTrigger value="info">Info</TabsTrigger><TabsTrigger value="notes">Notes</TabsTrigger></TabsList>
      <TabsContent value="info">Overview</TabsContent>
      <TabsContent value="notes">Your notes</TabsContent>
    </Tabs>
  )
}
```

## Overlays

Dialogs, contextual overlays, and hints.

### Alert Dialog · `alert-dialog`

**Exports** `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogMedia`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/alert-dialog
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/button, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/alert-dialog.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/alert-dialog)

```tsx
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Remove</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Remove item?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Remove</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Dialog · `dialog`

**Exports** `Dialog`, `DialogBody`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/dialog
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/dialog.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/dialog)

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody } from "@/components/ui/dialog"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Settings</DialogTitle><DialogDescription>Manage your profile.</DialogDescription></DialogHeader>
        <DialogBody>Profile</DialogBody>
      </DialogContent>
    </Dialog>
  )
}
```

### Drawer · `drawer`

**Exports** `Drawer`, `DrawerPortal`, `DrawerOverlay`, `DrawerSwipeHandle`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`

```sh
pnpm dlx shadcn@latest add @dolingo/drawer
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/drawer.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/drawer)

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"

export function Example() {
  return (
    <Drawer><DrawerTrigger>Open</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Settings</DrawerTitle><DrawerDescription>Manage your profile.</DrawerDescription></DrawerHeader></DrawerContent></Drawer>
  )
}
```

### Sheet · `sheet`

**Exports** `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`

```sh
pnpm dlx shadcn@latest add @dolingo/sheet
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sheet.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/sheet)

```tsx
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"

export function Example() {
  return (
    <Sheet><SheetTrigger>Open</SheetTrigger><SheetContent><SheetHeader><SheetTitle>Settings</SheetTitle><SheetDescription>Manage your profile.</SheetDescription></SheetHeader></SheetContent></Sheet>
  )
}
```

### Hover Card · `hover-card`

**Exports** `HoverCard`, `HoverCardTrigger`, `HoverCardContent`

```sh
pnpm dlx shadcn@latest add @dolingo/hover-card
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/hover-card.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/hover-card)

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"

export function Example() {
  return (
    <HoverCard><HoverCardTrigger href="/profile">Profile</HoverCardTrigger><HoverCardContent>Account details</HoverCardContent></HoverCard>
  )
}
```

### Popover · `popover`

**Exports** `Popover`, `PopoverClose`, `PopoverContent`, `PopoverDescription`, `PopoverHeader`, `PopoverTitle`, `PopoverTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/popover
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/popover.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/popover)

```tsx
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from "@/components/ui/popover"

export function Example() {
  return (
    <Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent><PopoverTitle>Details</PopoverTitle><PopoverDescription>Order status</PopoverDescription></PopoverContent></Popover>
  )
}
```

### Tooltip · `tooltip`

Wrap tooltips in TooltipProvider. Reuse an existing provider when available.

**Exports** `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`, `tooltipSurface`, `tooltipArrow`

```sh
pnpm dlx shadcn@latest add @dolingo/tooltip
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/tooltip.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/tooltip)

```tsx
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

export function Example() {
  return (
    <TooltipProvider><Tooltip><TooltipTrigger>Save</TooltipTrigger><TooltipContent>Save changes</TooltipContent></Tooltip></TooltipProvider>
  )
}
```

## Content & data

Present text, media, code, and structured data.

### Aspect Ratio · `aspect-ratio`

**Exports** `AspectRatio`

```sh
pnpm dlx shadcn@latest add @dolingo/aspect-ratio
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/aspect-ratio.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/aspect-ratio)

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export function Example() {
  return (
    <AspectRatio ratio={16 / 9}><div className="h-full bg-muted">Preview</div></AspectRatio>
  )
}
```

### Avatar · `avatar`

**Exports** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`, `AvatarBadge`

```sh
pnpm dlx shadcn@latest add @dolingo/avatar
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/avatar.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/avatar)

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export function Example() {
  return (
    <Avatar><AvatarImage src="/avatar.png" alt="Duan" /><AvatarFallback>DU</AvatarFallback></Avatar>
  )
}
```

### Badge · `badge`

**Exports** `Badge`, `badgeVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/badge
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/badge.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/badge)

```tsx
import { Badge } from "@/components/ui/badge"

export function Example() {
  return (
    <Badge variant="secondary">New</Badge>
  )
}
```

### Card · `card`

**Exports** `Card`, `CardMedia`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`

```sh
pnpm dlx shadcn@latest add @dolingo/card
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/card.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/card)

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

export function Example() {
  return (
    <Card>
      <CardHeader><CardTitle>Profile</CardTitle><CardDescription>Account details</CardDescription></CardHeader>
      <CardContent>Personal information</CardContent>
    </Card>
  )
}
```

### Carousel · `carousel`

**Exports** `type CarouselApi`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel`

```sh
pnpm dlx shadcn@latest add @dolingo/carousel
```

**Direct dependencies managed by the CLI** cn@^0.5.2, embla-carousel-react@^8.6.0, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/carousel.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/carousel)

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

export function Example() {
  return (
    <Carousel><CarouselContent><CarouselItem>First</CarouselItem><CarouselItem>Second</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
  )
}
```

### Chart · `chart`

**Exports** `type ChartConfig`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle`

```sh
pnpm dlx shadcn@latest add @dolingo/chart
```

**Direct dependencies managed by the CLI** cn@^0.5.2, recharts@^3.8.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/chart.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/chart)

```tsx
import { ChartContainer } from "@/components/ui/chart"
import { BarChart, Bar } from "recharts"

export function Example() {
  return (
    <ChartContainer config={{ visits: { label: "Visits", color: "var(--chart-1)" } }} className="h-48 w-full">
      <BarChart data={[{ visits: 8 }, { visits: 12 }]}><Bar dataKey="visits" fill="var(--color-visits)" /></BarChart>
    </ChartContainer>
  )
}
```

### Code Block · `code-block`

**Exports** `CodeBlock`, `type CodeBlockProps`, `type CodeLineState`

```sh
pnpm dlx shadcn@latest add @dolingo/code-block
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, prism-react-renderer@^2.4.1, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/code-block.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/code-block)

```tsx
import { CodeBlock } from "@/components/ui/code-block"

export function Example() {
  return (
    <CodeBlock code="const ready = true" language="tsx" copy />
  )
}
```

### Empty · `empty`

**Exports** `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia`

```sh
pnpm dlx shadcn@latest add @dolingo/empty
```

**Direct dependencies managed by the CLI** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/empty.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/empty)

```tsx
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"

export function Example() {
  return (
    <Empty><EmptyHeader><EmptyTitle>No results</EmptyTitle><EmptyDescription>Try another keyword.</EmptyDescription></EmptyHeader></Empty>
  )
}
```

### Item · `item`

**Exports** `Item`, `ItemMedia`, `ItemContent`, `ItemActions`, `ItemGroup`, `ItemSeparator`, `ItemTitle`, `ItemDescription`, `ItemHeader`, `ItemFooter`

```sh
pnpm dlx shadcn@latest add @dolingo/item
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/separator, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/item.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/item)

```tsx
import { Item, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item"

export function Example() {
  return (
    <Item><ItemContent><ItemTitle>Account</ItemTitle><ItemDescription>Personal details</ItemDescription></ItemContent></Item>
  )
}
```

### Kbd · `kbd`

**Exports** `Kbd`, `KbdGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/kbd
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/kbd.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/kbd)

```tsx
import { KbdGroup, Kbd } from "@/components/ui/kbd"

export function Example() {
  return (
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  )
}
```

### Marker · `marker`

**Exports** `Marker`, `MarkerContent`, `MarkerIcon`

```sh
pnpm dlx shadcn@latest add @dolingo/marker
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/marker.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/marker)

```tsx
import { Marker, MarkerContent } from "@/components/ui/marker"

export function Example() {
  return (
    <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
  )
}
```

### Table · `table`

**Exports** `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`

```sh
pnpm dlx shadcn@latest add @dolingo/table
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/table.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/table)

```tsx
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"

export function Example() {
  return (
    <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>Doo</TableCell></TableRow></TableBody>
    </Table>
  )
}
```

## Layout & disclosure

Organize space, scrolling, and expandable content.

### Accordion · `accordion`

**Exports** `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`

```sh
pnpm dlx shadcn@latest add @dolingo/accordion
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/accordion.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/accordion)

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export function Example() {
  return (
    <Accordion><AccordionItem value="help"><AccordionTrigger>Help</AccordionTrigger><AccordionContent>Contact support.</AccordionContent></AccordionItem></Accordion>
  )
}
```

### Collapsible · `collapsible`

**Exports** `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`

```sh
pnpm dlx shadcn@latest add @dolingo/collapsible
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/collapsible.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/collapsible)

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"

export function Example() {
  return (
    <Collapsible><CollapsibleTrigger>Show more</CollapsibleTrigger><CollapsibleContent>Details</CollapsibleContent></Collapsible>
  )
}
```

### Resizable · `resizable`

**Exports** `ResizableHandle`, `ResizablePanel`, `ResizablePanelGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/resizable
```

**Direct dependencies managed by the CLI** cn@^0.5.2, react-resizable-panels@^4.27.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/resizable.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/resizable)

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"

export function Example() {
  return (
    <ResizablePanelGroup orientation="horizontal"><ResizablePanel>Left</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>Right</ResizablePanel></ResizablePanelGroup>
  )
}
```

### Scroll Area · `scroll-area`

**Exports** `ScrollArea`, `ScrollBar`

```sh
pnpm dlx shadcn@latest add @dolingo/scroll-area
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/scroll-area.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/scroll-area)

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

export function Example() {
  return (
    <ScrollArea className="h-48">{Array.from({ length: 30 }, (_, i) => <p key={i}>Row {i + 1}</p>)}</ScrollArea>
  )
}
```

### Separator · `separator`

**Exports** `Separator`

```sh
pnpm dlx shadcn@latest add @dolingo/separator
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/separator.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/separator)

```tsx
import { Separator } from "@/components/ui/separator"

export function Example() {
  return (
    <div>Before<Separator />After</div>
  )
}
```

## Status & feedback

Show status, progress, loading, and notifications.

### Alert · `alert`

**Exports** `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`

```sh
pnpm dlx shadcn@latest add @dolingo/alert
```

**Direct dependencies managed by the CLI** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/alert.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/alert)

```tsx
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"

export function Example() {
  return (
    <Alert><AlertTitle>Saved</AlertTitle><AlertDescription>Your changes are ready.</AlertDescription></Alert>
  )
}
```

### Progress · `progress`

**Exports** `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`

```sh
pnpm dlx shadcn@latest add @dolingo/progress
```

**Direct dependencies managed by the CLI** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/progress.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/progress)

```tsx
import { Progress } from "@/components/ui/progress"

export function Example() {
  return (
    <Progress value={2} max={3} aria-label="Lesson progress" />
  )
}
```

### Skeleton · `skeleton`

**Exports** `Skeleton`

```sh
pnpm dlx shadcn@latest add @dolingo/skeleton
```

**Direct dependencies managed by the CLI** cn@^0.5.2, @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/skeleton.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/skeleton)

```tsx
import { Skeleton } from "@/components/ui/skeleton"

export function Example() {
  return (
    <Skeleton className="h-5 w-40" />
  )
}
```

### Toast · `sonner`

Toast uses the sonner registry ID. Mount Toaster once at the app root and trigger toast from sonner.

**Exports** `Toaster`

```sh
pnpm dlx shadcn@latest add @dolingo/sonner
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, next-themes@^0.4.6, sonner@^2.0.8, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sonner.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/sonner)

```tsx
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

export function Example() {
  return (
    <><Toaster /><button onClick={() => toast.success("Saved")}>Show toast</button></>
  )
}
```

### Spinner · `spinner`

**Exports** `Spinner`

```sh
pnpm dlx shadcn@latest add @dolingo/spinner
```

**Direct dependencies managed by the CLI** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme, @dolingo/use-dolingo-locale

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/spinner.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/spinner)

```tsx
import { Spinner } from "@/components/ui/spinner"

export function Example() {
  return (
    <span role="status"><Spinner /> Loading</span>
  )
}
```

## Mascots & branding

Use Doo and the brand marks in your interface.

### Doo · `doo`

Keep the sibling doo-art/ directory. animated enables idle motion and interactive enables pointer reactions. Both respect reduced motion.

**Exports** `type DooPose`, `type DooProps`, `Doo`

```sh
pnpm dlx shadcn@latest add @dolingo/doo
```

**Direct dependencies managed by the CLI** @dolingo/theme

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/doo.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/doo)

```tsx
import { Doo } from "@/components/ui/doo"

export function Example() {
  return (
    <Doo pose="reading" size={160} animated interactive aria-label="Doo reading" />
  )
}
```

### DooLesson · `doo-lesson`

Control state with idle, thinking, idea, waiting, correct, incorrect, encourage or completed. Feedback persists until the state changes. Size defaults to 128. Motion (animated) and shading default to true. Respects reduced motion. Supply aria-label when conveying feedback without text.

**Exports** `dooLessonStates`, `type DooLessonState`, `type DooLessonProps`, `DooLesson`

```sh
pnpm dlx shadcn@latest add @dolingo/doo-lesson
```

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/doo-lesson.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/doo-lesson)

```tsx
import { DooLesson } from "@/components/ui/doo-lesson"

export function Example() {
  return (
    <DooLesson state="correct" size={128} aria-label="Correct" />
  )
}
```

### BrandLogo · `brand-logo`

Choose web, app or mono. Use mono only on light backgrounds.

**Exports** `type BrandLogoVariant`, `type BrandLogoProps`, `BrandLogo`

```sh
pnpm dlx shadcn@latest add @dolingo/brand-logo
```

[Source](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/brand-logo.tsx) · [Preview](https://lenuxo.github.io/dolingo-ui/#/components/brand-logo)

```tsx
import { BrandLogo } from "@/components/ui/brand-logo"

export function Example() {
  return (
    <BrandLogo variant="web" size={36} aria-label="Dolingo UI" />
  )
}
```

## Verification

Run the project's type check, relevant tests and build. Verify rendering and keyboard behavior. Summarize changed files, results and remaining issues.

[Installation guide](https://lenuxo.github.io/dolingo-ui/#/guide) · [GitHub](https://github.com/lenuxo/dolingo-ui)
