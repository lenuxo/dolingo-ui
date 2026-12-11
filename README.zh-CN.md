# Dolingo UI

[English](README.md) · 简体中文

Dolingo UI 是采用 MIT 许可证的 React 组件库，基于 shadcn/ui 的 Base UI Maia，使用 Lucide 图标和系统字体。浅色与深色主题均以草绿色标记主要操作，以天蓝色标记焦点，正文和表面使用冷蓝灰。

[官网首页](https://lenuxo.github.io/dolingo-ui/) · [57 个组件](https://lenuxo.github.io/dolingo-ui/#/components) · [接入指南](https://lenuxo.github.io/dolingo-ui/#/guide)

## 安装

在已经初始化 shadcn/ui、使用 Tailwind CSS v4 的 React 项目中，将以下映射合并到 `components.json` 的 `registries` 字段。

```json
{
  "registries": {
    "@dolingo": "https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.6.0/public/r/{name}.json"
  }
}
```

安装一个组件，例如组合输入框。CLI 会一并安装它依赖的 Button、Input、Textarea 和共享主题。

```sh
pnpm dlx shadcn@latest add @dolingo/input-group
```

也可以直接使用固定版本的 URL。

```sh
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.6.0/public/r/input-group.json
```

CLI 会把源码写入项目配置的组件和 hooks 目录。安装共享主题会更新全局 shadcn 颜色和圆角变量，项目中引用这些变量的已有界面也会随之变化。使用 Tooltip 时，在相应组件树外层挂载 `TooltipProvider`；使用通知时，安装 `@dolingo/sonner` 并在应用中挂载一次 `Toaster`。

主题会安装由项目自行托管的 Noto Sans SC Black 字体分片。将页面语言设为 `zh-CN`，中文标题和使用 `font-extrabold`、`font-black` 的中文文字会用上粗体。自定义标题可用 `dolingo-display` 类。应用已有自己的字体栈时，可设置 `--dolingo-font-sans`。

已有项目可将 `@dolingo` 指向 v0.6.0，再运行 `pnpm dlx shadcn@latest add @dolingo/theme` 更新主题。

## 语言

预览页支持简体中文和英语，并记住上次选择。安装 `@dolingo/use-dolingo-locale`，可统一设置组件内置标签和日历的语言。Provider 接受 `en`（默认）或 `zh-CN`，业务文案由应用传入。

```tsx
import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>
```

## 徽标与折叠示例

双语预览提供 Badge 的变体、图标位置、加载状态、自定义色和长文本。使用 `render={<a href="…" />}` 渲染为链接，用 `data-icon="inline-start"` 或 `data-icon="inline-end"` 为对应侧的图标调整间距。Accordion 展示单项展开、多项展开、独立边框、卡片嵌套及禁用项。Collapsible 展示嵌套文件树和保留表单状态的设置面板。将内边距放在 `CollapsibleContent` 的子元素上，面板即可收起至零高度。

## 悬浮卡片、工具提示和通知

预览包含物理与逻辑方向、对话框内的悬浮卡片，以及长文本、快捷键、链接和禁用按钮的工具提示。为纯图标触发器提供可访问名称。为禁用按钮提供说明时，可以把工具提示触发器放在按钮外层可聚焦的元素上。

安装 `@dolingo/sonner` 并挂载一次 `Toaster`，即可通过 Sonner 的 `toast()`、`toast.success()` 或 `toast.promise()` 发送通知。预览中可关闭通知、撤销操作，以及查看异步成功和失败两种结果。

## 多行输入、加载指示、滑块和分隔线

Textarea 会随内容增高，并与 Input 共用字段颜色、焦点环和下沿样式。预览包含标签、说明、校验和禁用状态。Spinner 可通过 `className` 调整大小，并遵循减少动态效果设置。已有文字提示加载状态时，可给图标设置 `aria-hidden`。

为 Slider 传入数字可得到单个滑块，传入数组可选择范围。使用 `getAriaLabel` 分别命名各滑块，数值需要单位时可以用 `getAriaValueText`。Separator 支持水平和垂直布局，纯装饰线可设置 `decorative`，例如已有导航分组里的链接分隔线。

## 选择框、滚动区域、气泡面板和分页

Select 支持长选项换行，菜单会根据视口限制尺寸。预览包括分组、多选、当前选项对齐、校验与对话框内选择。Scroll Area 的 `orientation` 设置为 `horizontal` 或 `both` 可显示横向滚动条。用 `viewportProps` 给实际滚动区域传入可访问名称等属性。

Popover 支持物理和逻辑方向、对齐、视口边距与 `PopoverClose`。Pagination 用 `aria-current="page"` 标识当前页。传入 `disabled` 可禁用分页链接，例如首页的上一页。可用链接仍支持常规 URL 与浏览器导航。

## 侧滑面板和表格

Sheet 支持从视口四边滑入并遵循减少动态效果设置。将长内容放在 `SheetBody` 中，可在标题和页脚之间滚动。面板内已提供自己的 `SheetClose` 时，可用 `showCloseButton={false}` 隐藏右上角关闭按钮。

Table 保留原生表格语义，宽表格可在容器内横向滚动。用 `containerProps={{ role: "region", tabIndex: 0, "aria-label": "…" }}` 给滚动容器命名并让键盘可聚焦。预览包括表格说明、合计、选中行、行菜单、选择框和可编辑数量。

## 问卷

```sh
pnpm dlx shadcn@latest add @dolingo/questionnaire
```

传入带稳定 ID 的问题列表，并为同一题的各选项使用唯一的值。用 `multiple` 开启多选，用 `optional` 显示跳过按钮，用 `other` 提供自定义文本答案。不可用的选项可设置 `disabled`。返回上一题会保留答案。每一步都会校验，完成后会显示答卷摘要，并通过 `onComplete` 按题目顺序返回答案和明确跳过的题目。换用另一份问卷时，可设置不同的 React `key`。

使用 `variant="card"` 可显示为卡片，也可以放入 Dialog。字母或数字快捷键仅在焦点位于选项内时生效。用 `shortcutKeys="none"` 可隐藏快捷键。预览包含独立、卡片、弹窗、无说明和禁用选项五种示例。

## 进度条

Progress 默认采用 16 像素的圆角轨道和填充。使用 `ProgressLabel` 和 `ProgressValue` 可显示标签及数值。用 `max` 设置自定义上限，显示单位时也应提供对应的可访问数值。总量未知时传入 `value={null}`，填充会遵循减少动态效果偏好。双语预览包含可拖动滑块控制的进度条，以及可暂停的模拟上传。

## 支持的组件

v0.6.0 共提供 57 个 UI 模块。将表中的 ID 接在 `@dolingo/` 后即可安装，例如 `pnpm dlx shadcn@latest add @dolingo/calendar`。

| 类别 | 可安装的组件 ID |
| --- | --- |
| 操作 | `button`, `button-group`, `toggle`, `toggle-group` |
| 表单与选择 | `calendar`, `checkbox`, `combobox`, `field`, `input`, `input-group`, `input-otp`, `label`, `native-select`, `questionnaire`, `radio-group`, `select`, `slider`, `switch`, `textarea` |
| 导航与菜单 | `breadcrumb`, `command`, `context-menu`, `dropdown-menu`, `menubar`, `navigation-menu`, `pagination`, `sidebar`, `tabs` |
| 弹层与提示 | `alert-dialog`, `dialog`, `drawer`, `hover-card`, `popover`, `sheet`, `tooltip` |
| 内容与数据 | `aspect-ratio`, `avatar`, `badge`, `card`, `carousel`, `chart`, `code-block`, `empty`, `item`, `kbd`, `marker`, `table` |
| 布局与展开 | `accordion`, `collapsible`, `resizable`, `scroll-area`, `separator` |
| 状态与反馈 | `alert`, `progress`, `skeleton`, `sonner`, `spinner` |

此外，`@dolingo/theme` 提供共享主题，`@dolingo/use-mobile` 提供移动端断点 hook，两者单独计数。

## 原生选择框、导航菜单、标记和日历

- **Native Select** 使用系统原生选项列表。用 `NativeSelectOptGroup` 分组选项，`size="sm"` 显示 44px 高的控件。校验失败时设置 `aria-invalid` 并关联错误说明。
- **Navigation Menu** 支持触发弹层和直接跳转的链接。当前链接使用 `active`，弹层中留在当前页面的链接可以用 `closeOnClick` 在点击后关闭菜单。
- **Marker** 用 `MarkerIcon` 和 `MarkerContent` 组合活动记录。`variant="border"` 添加底部边线，`variant="separator"` 添加行内分隔线。通过 `render` 把整行渲染为链接或按钮。处理中可给 `MarkerContent` 加 `shimmer`，并给整行设置 `role="status"` 以播报更新。动态效果遵循系统的减少动态效果设置。
- **Calendar** 支持日期单选、多选、范围、周数和禁用日期。用 `captionLayout="dropdown"` 显示月份和年份下拉框，语言可由 `locale` 或 `DolingoLocaleProvider` 设置。给日期添加价格等内容时，可以复用 `CalendarDayButton`。

## 按钮

用 `variant` 选择外观，用 `size` 控制高度。在前置或后置图标上标记 `data-icon="inline-start"` 或 `data-icon="inline-end"`。仅图标按钮用 `icon` 系列尺寸并提供 `aria-label`。设置 `aria-invalid={true}` 会显示错误边框和提示环。预览页可查看这些组合。

### 颜色用途

| 用途 | Token |
| --- | --- |
| 主要按钮 | `--primary`、`--primary-foreground`、`--dolingo-button-edge` |
| 次级背景 | `--secondary`、`--secondary-foreground` |
| 次要按钮 | `--dolingo-action-blue` 引用 `--spark-blue`，配合 `--dolingo-action-blue-foreground` 和 `--dolingo-blue-edge` |
| 中性表面上的蓝色文字 | `--dolingo-link-blue` |
| 结构分隔、控件边界、焦点 | `--border`、`--input`、`--ring` |
| 错误与危险操作 | `--destructive` 用于文字和校验，`--dolingo-danger-fill` 与 `--dolingo-danger-ink` 用于实色按钮 |

浅色与深色配色沿用参考色相。浅色主题的主绿、链接文字、控件边界、焦点和错误提示按对比度调整。Secondary 按钮在 Spark Blue 底色上使用深色文字。

## 代码块

通过 `pnpm dlx shadcn@latest add @dolingo/code-block` 安装。用 `code` 传入源码，用 `language` 启用语法高亮。`showLineNumbers` 和 `startLine` 控制行号，`lineStates` 按从 1 开始的源码行位置标注新增、删除或高亮。用 `wrapToggle`、`copy`、`downloadName` 添加标题栏操作。`collapsedHeight` 和 `maxHeight` 以像素为单位。传入 `ansi` 可显示基础 ANSI 颜色，复制或下载时会去掉转义序列。

## 骨架屏

Skeleton 使用 `--muted` 与 18px 圆角。可通过 `className` 设置尺寸和圆角，例如 `size-10 rounded-full`。骨架默认隐藏于辅助技术，系统启用减少动态效果时显示静态占位。在实际加载区域设置 `aria-busy`。

## 卡片

Card 默认使用 24px 间距，`size="sm"` 使用 16px。可在根组件覆盖 `--card-spacing`，同时调整区块间距和内边距。给 `CardContent` 加 `px-0` 可让内容横向贴边。页眉用 `border-b`、页脚用 `border-t` 添加分隔线。`CardMedia` 放在首项或末项时，图片可贴合对应边缘。

## 按钮组

将控件直接放入 `ButtonGroup` 即可拼接边框。静态标签或动态数值使用 `ButtonGroupText`，纵向排列使用 `orientation="vertical"`。嵌套子组各自保留外圆角，组与组之间有间距。组内 Select 与默认按钮同为 48px 高，小尺寸为 40px。

## 复选框

为 `Checkbox` 关联可见标签，或提供可访问名称。`checked` 与 `onCheckedChange` 用于受控勾选，`indeterminate` 显示半选，`disabled` 禁用操作，`aria-invalid={true}` 标记校验错误。预览页的表头展示了部分行选中时的半选样式。

## 单选组

为 `RadioGroup` 提供可访问名称，并为每个 `RadioGroupItem` 关联标签。使用方向键切换选项。`disabled` 可禁用整个组或单个选项，在组或选项上设置 `aria-invalid={true}` 可显示校验样式。

## 命令面板

`Command` 可内联展示，也可放入 `CommandDialog`。通过 `trigger` 传入打开按钮，关闭时焦点会回到该按钮。用 `CommandGroup`、`CommandSeparator` 和 `CommandEmpty` 组织搜索结果。`CommandShortcut` 提供快捷键标签，按键组合由应用处理。

## 对话框

用 `DialogTitle` 和 `DialogDescription` 为弹窗提供标题和说明。把 `DialogBody` 直属放在 `DialogHeader` 与 `DialogFooter` 之间，长内容便可独立滚动，底部按钮保持可见。纯文本滚动区可加上可访问名称与 `tabIndex={0}`，支持键盘滚动。在 `DialogContent` 上设置 `showCloseButton={false}` 可隐藏右上角关闭图标，并通过 `DialogClose` 或 `<DialogFooter showCloseButton />` 提供关闭操作。

## 抽屉

使用 `swipeDirection` 选择打开方向，开启 `showSwipeHandle` 显示拖动手柄。用 `DrawerTitle` 提供标题，并用 `DrawerClose` 提供可见的关闭操作。把 `DrawerBody` 放在页眉和页脚之间，内容可以独立滚动。给正文加 `p-0` 可让内容贴到面板内缘。通过 `DrawerContent` 的类名设置面板宽高。竖向抽屉设置 `snapPoints` 时，将主要操作放在最小档位可见的区域。页面需要保持可操作时可设置 `modal={false}`。

## 输入框、组合输入与验证码

通过原生 `type` 选择输入类型，关联可见标签，并用 `aria-describedby` 关联说明或错误提示。通过 `aria-invalid` 显示错误边框与光环。

`InputGroupAddon` 支持 `inline-start`、`inline-end`、`block-start` 和 `block-end` 四个位置。使用组内的 `InputGroupInput` 或 `InputGroupTextarea`，外框就能随控件的聚焦和禁用状态变化。需要禁用附加区按钮时，在按钮上设置 `disabled`。

`InputOTP` 的槽位总数应与 `maxLength` 一致。在验证码输入上设置 `aria-invalid` 会同步标记各组。可用 `pattern` 限制字符，用 `pasteTransformer` 去掉粘贴内容中的空格或连字符。

## 选择框与开关

为 `SelectTrigger` 关联可见标签或提供可访问名称。默认和独立小号触发器分别高 48px 和 44px。小号触发器在 `ButtonGroup` 中与 40px 按钮对齐。在 `SelectContent` 上设置 `alignItemWithTrigger={false}`，即可按指定方向弹出菜单。为 `Switch` 关联标签，受控状态用 `checked` 和 `onCheckedChange`。

## 选项卡、切换按钮与切换组

将 `TabsList` 设为 `variant="line"` 可使用下划线样式。要纵向排列并使用上下方向键导航，在 `Tabs` 或 `ToggleGroup` 上设置 `orientation="vertical"`。独立切换按钮可用 `defaultPressed` 或 `pressed`，切换组可用 `multiple` 开启多选。描边组用 `spacing={0}` 拼接边框。纯图标控件需提供可访问名称。

## 条目与标签

在 `Item` 中组合媒体、正文和操作按钮，通过 `variant` 与 `size` 选择底色、描边和间距。整行可点击时，可通过 `render` 传入原生链接或按钮。若链接和操作按钮各有用途，将它们分别放入同级的 `ItemContent` 与 `ItemActions`。为 `ItemGroup` 的直接子项提供列表项语义。

用 `Label` 的 `htmlFor` 关联复选框、输入框或文本域的 `id`。在控件上设置 `disabled` 禁用交互。标签在控件前方时，可在 `Field` 或标签上设置 `data-disabled="true"` 显示禁用样式。

## 表单字段与空状态

通过 `htmlFor` 和 `id` 关联 `FieldLabel` 与控件，并用 `aria-describedby` 关联说明和错误文本。在 `Field` 上设置 `data-invalid`，同时在控件上设置 `aria-invalid`。在 `FieldGroup` 内使用 `orientation="responsive"`，布局会在分组宽度足够时切换为横向。 `FieldError` 支持单条消息或错误对象列表。

在 `EmptyHeader` 中放置标题、说明和可选图标。在 `EmptyContent` 中放置操作或搜索框。添加 `border` 可显示虚线边框，添加 `bg-muted` 可使用柔和底色。

## 本地开发

```sh
npm ci
npm run dev:preview
```

组件源码位于 `src/components/ui`，主题和条目依赖在 `registry.json` 中维护。构建会在 `public/r` 生成供 CLI 安装的 JSON。发布新版本时，将条目依赖和安装示例中的 URL 更新到新标签，重新构建并提交生成文件。

[Registry 清单](registry.json) · [MIT 许可证](LICENSE) · [上游来源与署名](NOTICE.md)

运行 `npm run build` 构建 registry，运行 `npm run build:preview` 构建 GitHub Pages 站点。

字体包有改动时，运行 `npm install --prefix packages/typography --no-package-lock` 安装固定版本的字库，再执行 `node packages/typography/font-faces.mjs` 和 `npm pack ./packages/typography`。将打出的包上传到对应 GitHub Release，并在构建 registry 前更新主题项里的依赖 URL。
