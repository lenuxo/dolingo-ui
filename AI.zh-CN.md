# Dolingo UI v0.10.0 · 组件使用手册

按用户任务从下表选取所需组件。每个条目包含安装方式、公开导出和可运行示例。只安装用到的组件，示例是独立文件。

遵循项目约定，保留已有定制。发现环境不兼容时先说明问题，不擅自迁移项目。

| 分类 | 组件 |
| --- | --- |
| 按钮与操作 | `button`、`button-group`、`toggle`、`toggle-group` |
| 表单与选择 | `calendar`、`checkbox`、`combobox`、`field`、`input`、`input-group`、`input-otp`、`label`、`native-select`、`questionnaire`、`radio-group`、`select`、`slider`、`switch`、`textarea` |
| 导航与菜单 | `breadcrumb`、`command`、`context-menu`、`dropdown-menu`、`menubar`、`navigation-menu`、`pagination`、`sidebar`、`tabs` |
| 弹层与对话框 | `alert-dialog`、`dialog`、`drawer`、`sheet`、`hover-card`、`popover`、`tooltip` |
| 内容与数据 | `aspect-ratio`、`avatar`、`badge`、`card`、`carousel`、`chart`、`code-block`、`empty`、`item`、`kbd`、`marker`、`table` |
| 布局与展开 | `accordion`、`collapsible`、`resizable`、`scroll-area`、`separator` |
| 状态与反馈 | `alert`、`progress`、`skeleton`、`sonner`、`spinner` |
| 角色与品牌 | `doo`、`doo-lesson`、`brand-logo` |

以下用 Button 演示接入流程。实际使用时请换成所需组件的 ID。

## 准备项目

需要 React、Tailwind CSS v4 和 shadcn 的 CSS 变量主题。Dolingo UI 基于 Base UI。检查 package.json、锁文件、全局 CSS 和路径别名，沿用项目的包管理器。

仅在项目没有 components.json 时，从应用根目录初始化。npm 项目把 pnpm dlx 换成 npx，Bun 项目换成 bunx。

```sh
pnpm dlx shadcn@latest init --base base
```

[shadcn Vite 指南](https://ui.shadcn.com/docs/installation/vite)

## 配置 registry

把以下条目合并进 components.json 的 registries 字段，保留其他配置与 {name} 占位符。地址固定到 v0.10.0，已有其他版本时请先检查差异。

```json
{
  "registries": {
    "@dolingo": "https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/{name}.json"
  }
}
```

或用 CLI 写入配置

```sh
pnpm dlx shadcn@latest registry add '@dolingo=https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/{name}.json'
```

## 安装组件

按包管理器选择一条命令。CLI 会写入组件及依赖。已有同名文件时先用 --diff 查看差异，保留本地修改。可以在同一条命令中添加多个组件。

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

或用 URL 直接安装

```sh
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/button.json
```

[浏览组件清单](https://lenuxo.github.io/dolingo-ui/#/components)

## 在代码中使用

组件源码会安装到项目里。根据 components.json 的 aliases.ui 调整示例导入路径，按需添加客户端边界并替换示例文案。

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Button variant="secondary">Save changes</Button>
  )
}
```

[试用组件](https://lenuxo.github.io/dolingo-ui/#/components/button)

## 主题与语言

主题 Token 写入 components.json 的 tailwind.css 所指向的全局样式文件。根元素添加 dark 类切换深色。检查复用相同语义变量的现有组件，并保留自定义配色。

仅需主题时可单独安装。

```sh
pnpm dlx shadcn@latest add @dolingo/theme
```

主题在项目内托管 Noto Sans SC Black。设置 lang="zh-CN" 后，中文标题、特粗文字和 dolingo-display 元素会使用这套字。

按需安装语言工具。DolingoLocaleProvider 支持 en 和 zh-CN，控制内置文案。业务文案由应用提供。

```sh
pnpm dlx shadcn@latest add @dolingo/use-dolingo-locale
```

```tsx
import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>
```

使用 Tooltip 时挂载 TooltipProvider，优先复用现有 Provider。

通知组件的 ID 是 sonner。在根布局挂载一次 Toaster，通过 sonner 的 toast 触发通知。

## 升级与排查

升级前保存当前改动，更新 registry URL 中的版本号，再检查差异。

```sh
pnpm dlx shadcn@latest add @dolingo/button --diff
```

**保留你的改动**

--overwrite 会替换已有文件，仅在明确确认后使用。定制过的组件请手动合并。

仅在确认覆盖后使用

```sh
pnpm dlx shadcn@latest add @dolingo/button --overwrite
```

找不到 @dolingo 时检查 registries 中的名称和 {name} 占位符。请在应用根目录执行命令，或用 --cwd 指定应用。

[查看版本记录](https://github.com/lenuxo/dolingo-ui/releases)

## 按钮与操作

按钮变体、连排操作与切换状态。

### Button（按钮） · `button`

**导出** `Button`, `buttonVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/button
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/button.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/button)

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Button variant="secondary">Save changes</Button>
  )
}
```

### Button Group（按钮组） · `button-group`

**导出** `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/button-group
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/separator, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/button-group.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/button-group)

```tsx
import { ButtonGroup } from "@/components/ui/button-group"

export function Example() {
  return (
    <ButtonGroup aria-label="History"><button>Undo</button><button>Redo</button></ButtonGroup>
  )
}
```

### Toggle（切换按钮） · `toggle`

**导出** `Toggle`, `toggleVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/toggle
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/toggle.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/toggle)

```tsx
import { Toggle } from "@/components/ui/toggle"

export function Example() {
  return (
    <Toggle aria-label="Bold">B</Toggle>
  )
}
```

### Toggle Group（切换组） · `toggle-group`

**导出** `ToggleGroup`, `ToggleGroupItem`

```sh
pnpm dlx shadcn@latest add @dolingo/toggle-group
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme, @dolingo/toggle

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/toggle-group.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/toggle-group)

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Example() {
  return (
    <ToggleGroup aria-label="Alignment"><ToggleGroupItem value="left">Left</ToggleGroupItem><ToggleGroupItem value="right">Right</ToggleGroupItem></ToggleGroup>
  )
}
```

## 表单与选择

构建输入、选择、校验和问卷。

### Calendar（日历） · `calendar`

**导出** `Calendar`, `CalendarDayButton`

```sh
pnpm dlx shadcn@latest add @dolingo/calendar
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, react-day-picker@^10.0.2, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/calendar.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/calendar)

```tsx
import { Calendar } from "@/components/ui/calendar"

export function Example() {
  return (
    <Calendar mode="single" />
  )
}
```

### Checkbox（复选框） · `checkbox`

**导出** `Checkbox`

```sh
pnpm dlx shadcn@latest add @dolingo/checkbox
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/checkbox.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/checkbox)

```tsx
import { Checkbox } from "@/components/ui/checkbox"

export function Example() {
  return (
    <label><Checkbox name="updates" /> Email updates</label>
  )
}
```

### Combobox（组合框） · `combobox`

**导出** `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxEmpty`, `ComboboxSeparator`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTrigger`, `ComboboxValue`, `useComboboxAnchor`

```sh
pnpm dlx shadcn@latest add @dolingo/combobox
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/input-group, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/combobox.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/combobox)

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

### Field（表单字段） · `field`

**导出** `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle`

```sh
pnpm dlx shadcn@latest add @dolingo/field
```

**CLI 自动处理的直接依赖** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/label, @dolingo/separator, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/field.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/field)

```tsx
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"

export function Example() {
  return (
    <Field><FieldLabel htmlFor="email">Email</FieldLabel><input type="email" id="email" /><FieldDescription>Used for receipts.</FieldDescription></Field>
  )
}
```

### Input（输入框） · `input`

**导出** `Input`

```sh
pnpm dlx shadcn@latest add @dolingo/input
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/input)

```tsx
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <Input aria-label="Email" type="email" placeholder="you@example.com" />
  )
}
```

### Input Group（组合输入框） · `input-group`

**导出** `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`

```sh
pnpm dlx shadcn@latest add @dolingo/input-group
```

**CLI 自动处理的直接依赖** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/button, @dolingo/input, @dolingo/textarea, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input-group.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/input-group)

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function Example() {
  return (
    <InputGroup><InputGroupAddon>https://</InputGroupAddon><InputGroupInput aria-label="Domain" /></InputGroup>
  )
}
```

### Input OTP（验证码） · `input-otp`

**导出** `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`

```sh
pnpm dlx shadcn@latest add @dolingo/input-otp
```

**CLI 自动处理的直接依赖** cn@^0.5.2, input-otp@^1.5.0, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/input-otp.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/input-otp)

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

### Label（标签） · `label`

**导出** `Label`

```sh
pnpm dlx shadcn@latest add @dolingo/label
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/label.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/label)

```tsx
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <Label>Email <input type="email" /></Label>
  )
}
```

### Native Select（原生选择框） · `native-select`

**导出** `NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption`

```sh
pnpm dlx shadcn@latest add @dolingo/native-select
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/native-select.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/native-select)

```tsx
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export function Example() {
  return (
    <NativeSelect aria-label="Language"><NativeSelectOption value="en">English</NativeSelectOption><NativeSelectOption value="zh-CN">中文</NativeSelectOption></NativeSelect>
  )
}
```

### Questionnaire（问卷） · `questionnaire`

**导出** `Questionnaire`, `type QuestionnaireAnswer`, `type QuestionnaireOption`, `type QuestionnaireProps`, `type QuestionnaireQuestion`

```sh
pnpm dlx shadcn@latest add @dolingo/questionnaire
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/card, @dolingo/input, @dolingo/kbd, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/questionnaire.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/questionnaire)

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

### Radio Group（单选组） · `radio-group`

**导出** `RadioGroup`, `RadioGroupItem`

```sh
pnpm dlx shadcn@latest add @dolingo/radio-group
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/radio-group.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/radio-group)

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Example() {
  return (
    <RadioGroup aria-label="Plan" defaultValue="free"><label><RadioGroupItem value="free" /> Free</label><label><RadioGroupItem value="pro" /> Pro</label></RadioGroup>
  )
}
```

### Select（选择框） · `select`

**导出** `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`

```sh
pnpm dlx shadcn@latest add @dolingo/select
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/select.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/select)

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

### Slider（滑块） · `slider`

**导出** `Slider`

```sh
pnpm dlx shadcn@latest add @dolingo/slider
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/slider.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/slider)

```tsx
import { Slider } from "@/components/ui/slider"

export function Example() {
  return (
    <Slider aria-label="Volume" defaultValue={50} max={100} />
  )
}
```

### Switch（开关） · `switch`

**导出** `Switch`

```sh
pnpm dlx shadcn@latest add @dolingo/switch
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/switch.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/switch)

```tsx
import { Switch } from "@/components/ui/switch"

export function Example() {
  return (
    <Switch aria-label="Notifications" defaultChecked />
  )
}
```

### Textarea（多行输入） · `textarea`

**导出** `Textarea`

```sh
pnpm dlx shadcn@latest add @dolingo/textarea
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/textarea.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/textarea)

```tsx
import { Textarea } from "@/components/ui/textarea"

export function Example() {
  return (
    <Textarea aria-label="Notes" placeholder="Add notes" />
  )
}
```

## 导航与菜单

在页面、命令和菜单之间移动。

### Breadcrumb（面包屑） · `breadcrumb`

**导出** `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`

```sh
pnpm dlx shadcn@latest add @dolingo/breadcrumb
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/breadcrumb.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/breadcrumb)

```tsx
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb"

export function Example() {
  return (
    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
  )
}
```

### Command（命令面板） · `command`

**导出** `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`

```sh
pnpm dlx shadcn@latest add @dolingo/command
```

**CLI 自动处理的直接依赖** cmdk@^1.1.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/dialog, @dolingo/input-group, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/command.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/command)

```tsx
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command"

export function Example() {
  return (
    <Command><CommandInput placeholder="Search" /><CommandList><CommandEmpty>No results</CommandEmpty><CommandItem>Settings</CommandItem></CommandList></Command>
  )
}
```

### Context Menu（上下文菜单） · `context-menu`

**导出** `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuRadioGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/context-menu
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/context-menu.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/context-menu)

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"

export function Example() {
  return (
    <ContextMenu><ContextMenuTrigger>Right-click here</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Copy</ContextMenuItem></ContextMenuContent></ContextMenu>
  )
}
```

### Dropdown Menu（下拉菜单） · `dropdown-menu`

**导出** `DropdownMenu`, `DropdownMenuPortal`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`

```sh
pnpm dlx shadcn@latest add @dolingo/dropdown-menu
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/dropdown-menu.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/dropdown-menu)

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"

export function Example() {
  return (
    <DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
  )
}
```

### Menubar（菜单栏） · `menubar`

**导出** `Menubar`, `MenubarPortal`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarGroup`, `MenubarSeparator`, `MenubarLabel`, `MenubarItem`, `MenubarShortcut`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`

```sh
pnpm dlx shadcn@latest add @dolingo/menubar
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/dropdown-menu, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/menubar.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/menubar)

```tsx
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"

export function Example() {
  return (
    <Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New</MenubarItem></MenubarContent></MenubarMenu></Menubar>
  )
}
```

### Navigation Menu（导航菜单） · `navigation-menu`

**导出** `NavigationMenu`, `NavigationMenuContent`, `NavigationMenuIndicator`, `NavigationMenuItem`, `NavigationMenuLink`, `NavigationMenuList`, `NavigationMenuTrigger`, `navigationMenuTriggerStyle`, `NavigationMenuPositioner`

```sh
pnpm dlx shadcn@latest add @dolingo/navigation-menu
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/navigation-menu.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/navigation-menu)

```tsx
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"

export function Example() {
  return (
    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="/">Home</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  )
}
```

### Pagination（分页） · `pagination`

**导出** `Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`

```sh
pnpm dlx shadcn@latest add @dolingo/pagination
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/pagination.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/pagination)

```tsx
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"

export function Example() {
  return (
    <Pagination><PaginationContent><PaginationItem><PaginationLink href="?page=1" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="?page=2">2</PaginationLink></PaginationItem></PaginationContent></Pagination>
  )
}
```

### Sidebar（侧边栏） · `sidebar`

**导出** `Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInput`, `SidebarInset`, `SidebarMenu`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubButton`, `SidebarMenuSubItem`, `SidebarProvider`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar`

```sh
pnpm dlx shadcn@latest add @dolingo/sidebar
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/input, @dolingo/separator, @dolingo/sheet, @dolingo/skeleton, @dolingo/theme, @dolingo/tooltip, @dolingo/use-mobile, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sidebar.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/sidebar)

```tsx
import { SidebarProvider, Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"

export function Example() {
  return (
    <SidebarProvider><Sidebar><SidebarContent>Navigation</SidebarContent></Sidebar><SidebarInset><SidebarTrigger /></SidebarInset></SidebarProvider>
  )
}
```

### Tabs（选项卡） · `tabs`

**导出** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/tabs
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/tabs.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/tabs)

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

## 弹层与对话框

对话框、浮层和就近提示。

### Alert Dialog（确认对话框） · `alert-dialog`

**导出** `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogMedia`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/alert-dialog
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/button, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/alert-dialog.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/alert-dialog)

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

### Dialog（对话框） · `dialog`

**导出** `Dialog`, `DialogBody`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/dialog
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/dialog.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/dialog)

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

### Drawer（抽屉） · `drawer`

**导出** `Drawer`, `DrawerPortal`, `DrawerOverlay`, `DrawerSwipeHandle`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`

```sh
pnpm dlx shadcn@latest add @dolingo/drawer
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/drawer.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/drawer)

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"

export function Example() {
  return (
    <Drawer><DrawerTrigger>Open</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Settings</DrawerTitle><DrawerDescription>Manage your profile.</DrawerDescription></DrawerHeader></DrawerContent></Drawer>
  )
}
```

### Sheet（侧滑面板） · `sheet`

**导出** `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`

```sh
pnpm dlx shadcn@latest add @dolingo/sheet
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sheet.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/sheet)

```tsx
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"

export function Example() {
  return (
    <Sheet><SheetTrigger>Open</SheetTrigger><SheetContent><SheetHeader><SheetTitle>Settings</SheetTitle><SheetDescription>Manage your profile.</SheetDescription></SheetHeader></SheetContent></Sheet>
  )
}
```

### Hover Card（悬浮卡片） · `hover-card`

**导出** `HoverCard`, `HoverCardTrigger`, `HoverCardContent`

```sh
pnpm dlx shadcn@latest add @dolingo/hover-card
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/hover-card.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/hover-card)

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"

export function Example() {
  return (
    <HoverCard><HoverCardTrigger href="/profile">Profile</HoverCardTrigger><HoverCardContent>Account details</HoverCardContent></HoverCard>
  )
}
```

### Popover（气泡面板） · `popover`

**导出** `Popover`, `PopoverClose`, `PopoverContent`, `PopoverDescription`, `PopoverHeader`, `PopoverTitle`, `PopoverTrigger`

```sh
pnpm dlx shadcn@latest add @dolingo/popover
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/popover.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/popover)

```tsx
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from "@/components/ui/popover"

export function Example() {
  return (
    <Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent><PopoverTitle>Details</PopoverTitle><PopoverDescription>Order status</PopoverDescription></PopoverContent></Popover>
  )
}
```

### Tooltip（工具提示） · `tooltip`

使用 Tooltip 时挂载 TooltipProvider，优先复用现有 Provider。

**导出** `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`, `tooltipSurface`, `tooltipArrow`

```sh
pnpm dlx shadcn@latest add @dolingo/tooltip
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/tooltip.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/tooltip)

```tsx
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

export function Example() {
  return (
    <TooltipProvider><Tooltip><TooltipTrigger>Save</TooltipTrigger><TooltipContent>Save changes</TooltipContent></Tooltip></TooltipProvider>
  )
}
```

## 内容与数据

呈现文本、媒体、代码和结构化数据。

### Aspect Ratio（宽高比） · `aspect-ratio`

**导出** `AspectRatio`

```sh
pnpm dlx shadcn@latest add @dolingo/aspect-ratio
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/aspect-ratio.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/aspect-ratio)

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export function Example() {
  return (
    <AspectRatio ratio={16 / 9}><div className="h-full bg-muted">Preview</div></AspectRatio>
  )
}
```

### Avatar（头像） · `avatar`

**导出** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`, `AvatarBadge`

```sh
pnpm dlx shadcn@latest add @dolingo/avatar
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/avatar.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/avatar)

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export function Example() {
  return (
    <Avatar><AvatarImage src="/avatar.png" alt="Duan" /><AvatarFallback>DU</AvatarFallback></Avatar>
  )
}
```

### Badge（徽标） · `badge`

**导出** `Badge`, `badgeVariants`

```sh
pnpm dlx shadcn@latest add @dolingo/badge
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/badge.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/badge)

```tsx
import { Badge } from "@/components/ui/badge"

export function Example() {
  return (
    <Badge variant="secondary">New</Badge>
  )
}
```

### Card（卡片） · `card`

**导出** `Card`, `CardMedia`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`

```sh
pnpm dlx shadcn@latest add @dolingo/card
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/card.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/card)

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

### Carousel（轮播） · `carousel`

**导出** `type CarouselApi`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel`

```sh
pnpm dlx shadcn@latest add @dolingo/carousel
```

**CLI 自动处理的直接依赖** cn@^0.5.2, embla-carousel-react@^8.6.0, lucide-react@^1.89.0, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/carousel.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/carousel)

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

export function Example() {
  return (
    <Carousel><CarouselContent><CarouselItem>First</CarouselItem><CarouselItem>Second</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
  )
}
```

### Chart（图表） · `chart`

**导出** `type ChartConfig`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle`

```sh
pnpm dlx shadcn@latest add @dolingo/chart
```

**CLI 自动处理的直接依赖** cn@^0.5.2, recharts@^3.8.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/chart.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/chart)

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

### Code Block（代码块） · `code-block`

**导出** `CodeBlock`, `type CodeBlockProps`, `type CodeLineState`

```sh
pnpm dlx shadcn@latest add @dolingo/code-block
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, prism-react-renderer@^2.4.1, @dolingo/button, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/code-block.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/code-block)

```tsx
import { CodeBlock } from "@/components/ui/code-block"

export function Example() {
  return (
    <CodeBlock code="const ready = true" language="tsx" copy />
  )
}
```

### Empty（空状态） · `empty`

**导出** `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia`

```sh
pnpm dlx shadcn@latest add @dolingo/empty
```

**CLI 自动处理的直接依赖** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/empty.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/empty)

```tsx
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"

export function Example() {
  return (
    <Empty><EmptyHeader><EmptyTitle>No results</EmptyTitle><EmptyDescription>Try another keyword.</EmptyDescription></EmptyHeader></Empty>
  )
}
```

### Item（项目条目） · `item`

**导出** `Item`, `ItemMedia`, `ItemContent`, `ItemActions`, `ItemGroup`, `ItemSeparator`, `ItemTitle`, `ItemDescription`, `ItemHeader`, `ItemFooter`

```sh
pnpm dlx shadcn@latest add @dolingo/item
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/separator, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/item.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/item)

```tsx
import { Item, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item"

export function Example() {
  return (
    <Item><ItemContent><ItemTitle>Account</ItemTitle><ItemDescription>Personal details</ItemDescription></ItemContent></Item>
  )
}
```

### Kbd（键帽） · `kbd`

**导出** `Kbd`, `KbdGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/kbd
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/kbd.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/kbd)

```tsx
import { KbdGroup, Kbd } from "@/components/ui/kbd"

export function Example() {
  return (
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  )
}
```

### Marker（标记） · `marker`

**导出** `Marker`, `MarkerContent`, `MarkerIcon`

```sh
pnpm dlx shadcn@latest add @dolingo/marker
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/marker.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/marker)

```tsx
import { Marker, MarkerContent } from "@/components/ui/marker"

export function Example() {
  return (
    <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
  )
}
```

### Table（表格） · `table`

**导出** `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`

```sh
pnpm dlx shadcn@latest add @dolingo/table
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/table.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/table)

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

## 布局与展开

组织空间、滚动区域和展开内容。

### Accordion（手风琴） · `accordion`

**导出** `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`

```sh
pnpm dlx shadcn@latest add @dolingo/accordion
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/accordion.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/accordion)

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export function Example() {
  return (
    <Accordion><AccordionItem value="help"><AccordionTrigger>Help</AccordionTrigger><AccordionContent>Contact support.</AccordionContent></AccordionItem></Accordion>
  )
}
```

### Collapsible（折叠面板） · `collapsible`

**导出** `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`

```sh
pnpm dlx shadcn@latest add @dolingo/collapsible
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/collapsible.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/collapsible)

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"

export function Example() {
  return (
    <Collapsible><CollapsibleTrigger>Show more</CollapsibleTrigger><CollapsibleContent>Details</CollapsibleContent></Collapsible>
  )
}
```

### Resizable（可调面板） · `resizable`

**导出** `ResizableHandle`, `ResizablePanel`, `ResizablePanelGroup`

```sh
pnpm dlx shadcn@latest add @dolingo/resizable
```

**CLI 自动处理的直接依赖** cn@^0.5.2, react-resizable-panels@^4.27.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/resizable.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/resizable)

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"

export function Example() {
  return (
    <ResizablePanelGroup orientation="horizontal"><ResizablePanel>Left</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>Right</ResizablePanel></ResizablePanelGroup>
  )
}
```

### Scroll Area（滚动区域） · `scroll-area`

**导出** `ScrollArea`, `ScrollBar`

```sh
pnpm dlx shadcn@latest add @dolingo/scroll-area
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/scroll-area.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/scroll-area)

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

export function Example() {
  return (
    <ScrollArea className="h-48">{Array.from({ length: 30 }, (_, i) => <p key={i}>Row {i + 1}</p>)}</ScrollArea>
  )
}
```

### Separator（分隔线） · `separator`

**导出** `Separator`

```sh
pnpm dlx shadcn@latest add @dolingo/separator
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/separator.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/separator)

```tsx
import { Separator } from "@/components/ui/separator"

export function Example() {
  return (
    <div>Before<Separator />After</div>
  )
}
```

## 状态与反馈

呈现状态、进度、加载与通知。

### Alert（提示） · `alert`

**导出** `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`

```sh
pnpm dlx shadcn@latest add @dolingo/alert
```

**CLI 自动处理的直接依赖** class-variance-authority@^0.7.1, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/alert.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/alert)

```tsx
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"

export function Example() {
  return (
    <Alert><AlertTitle>Saved</AlertTitle><AlertDescription>Your changes are ready.</AlertDescription></Alert>
  )
}
```

### Progress（进度条） · `progress`

**导出** `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`

```sh
pnpm dlx shadcn@latest add @dolingo/progress
```

**CLI 自动处理的直接依赖** @base-ui/react@^1.9.0, cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/progress.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/progress)

```tsx
import { Progress } from "@/components/ui/progress"

export function Example() {
  return (
    <Progress value={2} max={3} aria-label="Lesson progress" />
  )
}
```

### Skeleton（骨架屏） · `skeleton`

**导出** `Skeleton`

```sh
pnpm dlx shadcn@latest add @dolingo/skeleton
```

**CLI 自动处理的直接依赖** cn@^0.5.2, @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/skeleton.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/skeleton)

```tsx
import { Skeleton } from "@/components/ui/skeleton"

export function Example() {
  return (
    <Skeleton className="h-5 w-40" />
  )
}
```

### Toast（通知） · `sonner`

通知组件的 ID 是 sonner。在根布局挂载一次 Toaster，通过 sonner 的 toast 触发通知。

**导出** `Toaster`

```sh
pnpm dlx shadcn@latest add @dolingo/sonner
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, next-themes@^0.4.6, sonner@^2.0.8, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/sonner.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/sonner)

```tsx
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

export function Example() {
  return (
    <><Toaster /><button onClick={() => toast.success("Saved")}>Show toast</button></>
  )
}
```

### Spinner（加载指示） · `spinner`

**导出** `Spinner`

```sh
pnpm dlx shadcn@latest add @dolingo/spinner
```

**CLI 自动处理的直接依赖** cn@^0.5.2, lucide-react@^1.89.0, @dolingo/theme, @dolingo/use-dolingo-locale

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/spinner.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/spinner)

```tsx
import { Spinner } from "@/components/ui/spinner"

export function Example() {
  return (
    <span role="status"><Spinner /> Loading</span>
  )
}
```

## 角色与品牌

在界面中使用 Doo 和品牌标识。

### Doo（变色龙吉祥物） · `doo`

保留 doo-art/ 目录。animated 开启待机动画，interactive 开启指针交互，两者均遵循减少动态效果设置。

**导出** `type DooPose`, `type DooProps`, `Doo`

```sh
pnpm dlx shadcn@latest add @dolingo/doo
```

**CLI 自动处理的直接依赖** @dolingo/theme

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/doo.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/doo)

```tsx
import { Doo } from "@/components/ui/doo"

export function Example() {
  return (
    <Doo pose="reading" size={160} animated interactive aria-label="Doo reading" />
  )
}
```

### DooLesson（课程反馈） · `doo-lesson`

用 state 控制 idle、thinking、idea、waiting、correct、incorrect、encourage 或 completed。反馈会保留到下一次状态变化。size 默认 128，animated 和 shading 默认开启。遵循系统减少动态效果设置。独立传达结果时请提供 aria-label。

**导出** `dooLessonStates`, `type DooLessonState`, `type DooLessonProps`, `DooLesson`

```sh
pnpm dlx shadcn@latest add @dolingo/doo-lesson
```

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/doo-lesson.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/doo-lesson)

```tsx
import { DooLesson } from "@/components/ui/doo-lesson"

export function Example() {
  return (
    <DooLesson state="correct" size={128} aria-label="Correct" />
  )
}
```

### BrandLogo（品牌标识） · `brand-logo`

可选 web、app、mono，单色版仅用于浅底。

**导出** `type BrandLogoVariant`, `type BrandLogoProps`, `BrandLogo`

```sh
pnpm dlx shadcn@latest add @dolingo/brand-logo
```

[源码](https://github.com/lenuxo/dolingo-ui/blob/v0.10.0/src/components/ui/brand-logo.tsx) · [预览](https://lenuxo.github.io/dolingo-ui/#/components/brand-logo)

```tsx
import { BrandLogo } from "@/components/ui/brand-logo"

export function Example() {
  return (
    <BrandLogo variant="web" size={36} aria-label="Dolingo UI" />
  )
}
```

## 验证

按项目约定运行类型检查、相关测试和构建，验证渲染与键盘操作。总结修改的文件、验证结果和未解决的问题。

[接入指南](https://lenuxo.github.io/dolingo-ui/#/guide) · [GitHub](https://github.com/lenuxo/dolingo-ui)
