# Dolingo UI · Brand assets

| SVG | Usage / 用途 |
| --- | --- |
| [A · Web](dolingo-web.svg) | Website icon and page accents · 网站图标与页面装饰 |
| [B · App](dolingo-app.svg) | App icon · 应用图标 |
| [C · Mono](dolingo-mono.svg) | Dark mark on light backgrounds only · 仅限浅色背景搭配深色主体 |
| [Doo](dolingo-chameleon.svg) | Original full-body mascot · 变色龙全身静态原稿 |

## DooLesson · 课堂反馈

[React component / 组件源码](../src/components/ui/doo-lesson.tsx) · [Usage / 使用说明](../AI.zh-CN.md)

Set `state` from the current lesson result. Doo keeps the cue visible until the next state change. Use `animated={false}` for a still frame or `shading={false}` for flat colors.

将 `state` 绑定到练习状态，气泡会保留到下一次状态变化。用 `animated={false}` 关闭动画，用 `shading={false}` 切换为纯色。组件可独立使用，无需安装 Doo 插画。

## Doo

[Gallery / 角色画廊](https://lenuxo.github.io/dolingo-ui/#/brand?section=gallery) · [Registry setup / 接入指南](https://lenuxo.github.io/dolingo-ui/#/guide?section=registry)

```bash
pnpm dlx shadcn@latest add @dolingo/doo
```

Keep the installed `doo-art/` folder beside `doo.tsx`. The waving pose loads immediately. Additional poses load on demand.

请保留安装在 `doo.tsx` 同级的 `doo-art/` 目录。挥手姿态随组件加载，其他姿态按需加载。

[React component / 组件源码](../src/components/ui/doo.tsx) · [Playground / 交互预览](https://lenuxo.github.io/dolingo-ui/#/components/doo)

```tsx
import { Doo } from "@/components/ui/doo"

export function Reading() {
  return <Doo pose="reading" size={192} color="original" animated interactive aria-label="Doo reading" />
}
```

- `pose` — `default` (wave / 挥手), `teaching`, `reading`, `listening`, `writing`, `thinking`, `idea`, `correct`, `incorrect`, `celebrating`, `retry`, `exploring`, `streak`, `sleeping`, `graduating`, `empty`, `error`, `loading`.
- `size` — Width in pixels, default 160. 宽度以像素为单位，默认 160。
- `color` — `theme` follows the palette, `original` keeps the artwork green. 默认跟随主题，可切换为原色。
- `animated` / `interactive` — Opt in to pose-specific idle motion and pointer interaction. Both respect reduced motion. 每个姿态都有独立的待机动画。待机动画和指针交互默认关闭，均尊重系统的减少动态效果设置。
- Decorative by default. Add `aria-label` for meaningful images. 默认仅作装饰，传达信息时请提供无障碍名称。

Run `npm run build` after editing the SVG sources. 修改 SVG 原稿后运行 `npm run build` 同步组件与注册表。

## BrandLogo / 品牌标识

[Source / 组件源码](../src/components/ui/brand-logo.tsx) · [Local registry item / 本地注册表文件](../public/r/brand-logo.json)

The web mark is the default. Use `size` to set both dimensions. A logo next to visible brand text is decorative. Give a standalone logo an accessible name.

默认显示网站标识，`size` 同时控制宽高。旁边有品牌文字时，标识默认作为装饰。单独展示时请添加无障碍名称。

```tsx
import { BrandLogo } from "@/components/ui/brand-logo"

export function BrandExamples() {
  return (
    <>
      <BrandLogo size={36} /> Dolingo UI
      <BrandLogo variant="app" size={64} aria-label="Dolingo UI" />
      <span style={{ display: "inline-block", background: "white" }}>
        <BrandLogo variant="mono" size={48} aria-label="Dolingo UI" />
      </span>
    </>
  )
}
```

Run `npm run build` after editing the three logo SVGs. The generated React component works without an SVG loader or the Doo component.

修改三份标识 SVG 后运行 `npm run build`。生成的组件可独立使用，无需 SVG 加载器或 Doo 组件。

**Mono** uses the background for the whites of the eyes and the smile. Keep the mark dark and the background light. Never reverse it for dark mode.

**单色版**的眼白和笑容由背景透出。请保留浅底深色的明暗关系，禁止在深色背景上反白使用。

[Animated mascot layers / 官网动画分层素材](../preview/assets/lesson-chameleon.svg)

[Teaching scenes / 教学场景角色素材](scenes/README.md)
