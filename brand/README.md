# Dolingo UI · Brand assets

| SVG | Usage / 用途 |
| --- | --- |
| [A · Web](dolingo-web.svg) | Website icon and page accents · 网站图标与页面装饰 |
| [B · App](dolingo-app.svg) | App icon · 应用图标 |
| [C · Mono](dolingo-mono.svg) | Dark mark on light backgrounds only · 仅限浅色背景搭配深色主体 |
| [Doo](dolingo-chameleon.svg) | Original full-body mascot · 变色龙全身静态原稿 |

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

## Logos / 标识

**Mono** uses the background for the whites of the eyes and the smile. Keep the mark dark and the background light. Never reverse it for dark mode.

**单色版**的眼白和笑容由背景透出。请保留浅底深色的明暗关系，禁止在深色背景上反白使用。

[Animated mascot layers / 官网动画分层素材](../preview/assets/lesson-chameleon.svg)

[Teaching scenes / 教学场景角色素材](scenes/README.md)
