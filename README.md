# <img src="brand/dolingo-web.svg" width="40" height="40" align="absmiddle" alt=""> Dolingo UI

**Dolingo UI is an open-source shadcn/ui registry for building React interfaces with a consistent design system.** Install the components you need as source code you can edit, use shared design tokens across your app, and try the components in a bilingual interactive gallery.

## [Explore the live component site ↗](https://lenuxo.github.io/dolingo-ui/)

[Component gallery](https://lenuxo.github.io/dolingo-ui/#/components) · [Brand](https://lenuxo.github.io/dolingo-ui/#/brand) · [Installation guide](https://lenuxo.github.io/dolingo-ui/#/guide) · [简体中文](README.zh-CN.md)

**[AI coding reference](AI.md)** · Give your assistant the setup guide and examples by category. Copy the full reference from the catalog or just one component from its detail page.

[![Practice with Doo on the Dolingo UI homepage](docs/images/home.webp)](https://lenuxo.github.io/dolingo-ui/)

## Install your first component

Run this in a React project configured for shadcn/ui with Tailwind CSS v4.

<!-- generated:install -->
```bash
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/lenuxo/dolingo-ui/v0.10.0/public/r/button.json
```
<!-- /generated:install -->

The CLI copies the component source into your project and adds the shared theme. The theme sets global color and radius tokens, so existing components that use those tokens will pick up the new styles.

To enable the `@dolingo/` shorthand, add the registry entry to your project's `components.json`.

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

For setup from scratch, dark mode, and localization, see the [installation guide](https://lenuxo.github.io/dolingo-ui/#/guide).

## Meet Doo

Doo is the Dolingo UI chameleon and a React component you can install. Welcome a new user, show an empty search result, or celebrate a milestone. Try the poses in the [gallery](https://lenuxo.github.io/dolingo-ui/#/brand?section=gallery), adjust the colors, size, and motion, then copy the JSX.

[![Doo in empty, error and loading states](docs/images/doo.webp)](https://lenuxo.github.io/dolingo-ui/#/components/doo)

With the `@dolingo` registry configured above, run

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
      <p>No matches. Try another keyword.</p>
    </div>
  )
}
```

`animated` enables idle motion and `interactive` enables pointer reactions. Both are off by default and respect reduced motion. [See all poses and props](brand/README.md#doo).

## Try the components and themes

Browse interactive demos in English or Simplified Chinese and copy the install command from each component page. Open **Color theme** in the header to switch between **Dolingo Default, Celadon, Iris, and Terracotta**, each with light and dark palettes. See how the colors, radius, spacing, and typography are defined in the [design token reference](https://lenuxo.github.io/dolingo-ui/#/components/tokens).

[![Button variants in the Iris dark theme with the theme picker open](docs/images/components.webp)](https://lenuxo.github.io/dolingo-ui/#/components/button)

The installed registry ships Dolingo's default theme. The gallery's presets are available on the website for previewing the components.

<details>
<summary>Component IDs</summary>

<!-- generated:catalog -->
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
<!-- /generated:catalog -->

</details>

## Run the site locally

```bash
npm ci
npm run dev:preview
```

Component source lives in [`src/components/ui`](src/components/ui). Run `npm run build` to generate the installable registry files, or `npm run build:preview` to build the site.

Use Node.js 24 and `npm run docs:generate` to refresh both AI references and the generated README sections. Run `npm run docs:check` to catch drift. [Maintenance notes](docs/ai-reference.md)

Built by [Duan](https://github.com/lenuxo) · [MIT License](LICENSE) · [Source and credits](NOTICE.md)
