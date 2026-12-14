# <img src="brand/dolingo-web.svg" width="40" height="40" align="absmiddle" alt=""> Dolingo UI

**Dolingo UI 是面向 React 项目的开源 shadcn/ui 组件库。** 按需安装组件，源码可直接在项目中修改。共享设计 Token 让界面保持一致，中英双语文档提供可交互的示例和接入指南。

## [打开组件网站 ↗](https://lenuxo.github.io/dolingo-ui/)

[组件与主题](https://lenuxo.github.io/dolingo-ui/#/components) · [品牌设计](https://lenuxo.github.io/dolingo-ui/#/brand) · [接入指南](https://lenuxo.github.io/dolingo-ui/#/guide) · [English](README.md)

**[给 AI 编程助手的完整组件手册](AI.zh-CN.md)** · 包含接入步骤和分组示例。也可在官网组件总览复制全文，或在组件详情页只复制当前组件的用法。

[![和 Doo 一起在首页体验组件](docs/images/home-zh.webp)](https://lenuxo.github.io/dolingo-ui/)

## 安装第一个组件

这条命令适用于已配置 shadcn/ui 和 Tailwind CSS v4 的 React 项目。

<!-- generated:install -->
```bash
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/button.json
```
<!-- /generated:install -->

CLI 会把组件源码和共享主题写入项目。主题提供全局颜色和圆角变量，使用这些变量的现有组件也会应用新样式。

把 registry 配置合并到项目的 `components.json`，就可以用 `@dolingo/` 短命令批量安装。

<!-- generated:config -->
```json
{
  "registries": {
    "@dolingo": "https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/{name}.json"
  }
}
```
<!-- /generated:config -->

<!-- generated:multiple -->
```bash
pnpm dlx shadcn@latest add @dolingo/button @dolingo/card
```
<!-- /generated:multiple -->

从零初始化项目、接入深色模式或配置组件语言，见[完整接入指南](https://lenuxo.github.io/dolingo-ui/#/guide)。

## 认识一下Doo

Doo 是 Dolingo UI 的变色龙吉祥物，也是一个可按需安装的 React 组件。用它欢迎新用户、提示搜索结果为空，或庆祝任务完成。在[角色画廊](https://lenuxo.github.io/dolingo-ui/#/brand?section=gallery)试试不同动作，选好配色、大小和交互后直接复制 JSX。

[![Doo 的空状态、报错和加载中姿态](docs/images/doo-zh.webp)](https://lenuxo.github.io/dolingo-ui/#/components/doo)

配置好上面的 `@dolingo` 注册表后，运行

<!-- generated:doo -->
```bash
pnpm dlx shadcn@latest add @dolingo/doo
```
<!-- /generated:doo -->

```tsx
import { Doo } from "@/components/ui/doo"

export function NoResults() {
  return (
    <div>
      <Doo pose="empty" size={160} animated interactive />
      <p>没有匹配的结果，试试其他关键词。</p>
    </div>
  )
}
```

`animated` 开启待机动画，`interactive` 开启指针交互。两者默认关闭，并遵循系统的减少动态效果设置。[查看全部姿态和参数](brand/README.md#doo)

## 试用组件和主题

组件清单支持中英文切换。打开详情即可试交互、看变体、复制安装命令。点击网站右上角的「主题配色」，可切换 **Dolingo 默认、青瓷、鸢尾、赤陶**四套配色，每套都有浅色和深色版本。在[设计 Token](https://lenuxo.github.io/dolingo-ui/#/components/tokens)里可以查到当前配色的变量值，以及圆角、间距和字体设定。

[![组件详情页中的鸢尾深色主题、按钮变体和配色菜单](docs/images/components-zh.webp)](https://lenuxo.github.io/dolingo-ui/#/components/button)

通过 registry 安装时使用 Dolingo 默认主题。其他预设可在网站上切换，查看组件在不同配色下的表现。

<details>
<summary>查看组件 ID</summary>

<!-- generated:catalog -->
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
<!-- /generated:catalog -->

</details>

## 在本地运行网站

```bash
npm ci
npm run dev:preview
```

组件源码位于 [`src/components/ui`](src/components/ui)。用 `npm run build` 生成 CLI 安装文件，用 `npm run build:preview` 构建网站。

使用 Node.js 24 运行 `npm run docs:generate` 更新双语手册和 README 的生成区块。`npm run docs:check` 会检查文档是否与注册表、组件清单和示例保持同步。[维护说明](docs/ai-reference.md)

作者 [Duan](https://github.com/lenuxo) · [MIT 许可证](LICENSE) · [来源与署名](NOTICE.md)
