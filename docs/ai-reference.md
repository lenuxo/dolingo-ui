# Maintaining the AI reference / 维护 AI 文档

[English reference](../AI.md) · [中文手册](../AI.zh-CN.md)

Edit the sources below. The catalog’s **Copy all docs for AI** button calls the same renderer that writes both Markdown files. The homepage, guide, and component pages select smaller portions of that data.

请修改下表中的源文件。总览复制按钮与仓库手册共用同一个渲染函数，首页、接入指南和组件详情只取当前任务需要的内容。

| Source / 来源 | Owns / 维护内容 |
| --- | --- |
| [package.json](../package.json) · [site-data.ts](../preview/site-data.ts) | Version, install commands, preview status / 版本、命令和预览状态 |
| [registry.json](../registry.json) · [UI source](../src/components/ui) | IDs, files, dependencies, public exports / 组件 ID、源码路径、依赖和导出 |
| [catalog-data.ts](../preview/catalog-data.ts) | Groups, display names and order / 分类、名称和顺序 |
| [ai-examples.tsx](../preview/ai-examples.tsx) | One type-checked JSX expression per component ID, using named imports / 每个组件对应一个可类型检查的 JSX 示例，使用具名导入 |
| [ai-docs.ts](../preview/ai-docs.ts) | Bilingual guide blocks, usage notes and Markdown layouts / 双语指南、使用提示及文档格式 |

Use Node.js 24. Run `npm run docs:generate` after editing the sources. Run `npm run build` instead when registry files or artwork also changed. Commit the generated files with the edits. The Pages workflow checks for drift before deploying.

请使用 Node.js 24。修改源文件后执行 `npm run docs:generate`。若注册表或插画有变化，执行 `npm run build` 即可同时更新注册表和文档。将生成结果与源码一同提交。Pages 部署前会检查是否遗漏更新。

```sh
npm run docs:check
npm run typecheck
npm run build:preview
```

Keep explanatory text outside the generated README markers. Restart the preview server after changing examples or export names so Vite rebuilds its metadata.

README 的手写说明放在生成标记外。修改示例或导出名称后重启预览服务，以刷新构建时提取的元数据。
