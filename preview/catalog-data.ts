import type { ComponentType } from "react";

type DemoModule = { default: Record<string, ComponentType> };
type ComponentEntry = readonly [id: string, chinese: string, title?: string];
type Category = {
  id: string;
  label: readonly [string, string];
  description: readonly [string, string];
  entries: readonly ComponentEntry[];
  load: () => Promise<DemoModule>;
};

export const categories: Category[] = [
  {
    id: "actions",
    label: ["按钮与操作", "Actions"],
    description: ["按钮变体、连排操作与切换状态。", "Buttons, grouped actions, and toggles."],
    load: () => import("./actions"),
    entries: [
      ["button", "按钮"],
      ["button-group", "按钮组"],
      ["toggle", "切换按钮"],
      ["toggle-group", "切换组"],
    ],
  },
  {
    id: "forms",
    label: ["表单与选择", "Forms & selection"],
    description: ["构建输入、选择、校验和问卷。", "Inputs, selection, validation, and questionnaires."],
    load: () => import("./forms"),
    entries: [
      ["calendar", "日历"],
      ["checkbox", "复选框"],
      ["combobox", "组合框"],
      ["field", "表单字段"],
      ["input", "输入框"],
      ["input-group", "组合输入框"],
      ["input-otp", "验证码"],
      ["label", "标签"],
      ["native-select", "原生选择框"],
      ["questionnaire", "问卷"],
      ["radio-group", "单选组"],
      ["select", "选择框"],
      ["slider", "滑块"],
      ["switch", "开关"],
      ["textarea", "多行输入"],
    ],
  },
  {
    id: "navigation",
    label: ["导航与菜单", "Navigation & menus"],
    description: ["在页面、命令和菜单之间移动。", "Move between pages, commands, and menus."],
    load: () => import("./navigation"),
    entries: [
      ["breadcrumb", "面包屑"],
      ["command", "命令面板"],
      ["context-menu", "上下文菜单"],
      ["dropdown-menu", "下拉菜单"],
      ["menubar", "菜单栏"],
      ["navigation-menu", "导航菜单"],
      ["pagination", "分页"],
      ["sidebar", "侧边栏"],
      ["tabs", "选项卡"],
    ],
  },
  {
    id: "overlays",
    label: ["弹层与对话框", "Overlays"],
    description: ["对话框、浮层和就近提示。", "Dialogs, contextual overlays, and hints."],
    load: () => import("./overlays"),
    entries: [
      ["alert-dialog", "确认对话框"],
      ["dialog", "对话框"],
      ["drawer", "抽屉"],
      ["sheet", "侧滑面板"],
      ["hover-card", "悬浮卡片"],
      ["popover", "气泡面板"],
      ["tooltip", "工具提示"],
    ],
  },
  {
    id: "content",
    label: ["内容与数据", "Content & data"],
    description: ["呈现文本、媒体、代码和结构化数据。", "Present text, media, code, and structured data."],
    load: () => import("./content"),
    entries: [
      ["aspect-ratio", "宽高比"],
      ["avatar", "头像"],
      ["badge", "徽标"],
      ["card", "卡片"],
      ["carousel", "轮播"],
      ["chart", "图表"],
      ["code-block", "代码块"],
      ["empty", "空状态"],
      ["item", "项目条目"],
      ["kbd", "键帽"],
      ["marker", "标记"],
      ["table", "表格"],
    ],
  },
  {
    id: "layout",
    label: ["布局与展开", "Layout & disclosure"],
    description: ["组织空间、滚动区域和展开内容。", "Organize space, scrolling, and expandable content."],
    load: () => import("./layout"),
    entries: [
      ["accordion", "手风琴"],
      ["collapsible", "折叠面板"],
      ["resizable", "可调面板"],
      ["scroll-area", "滚动区域"],
      ["separator", "分隔线"],
    ],
  },
  {
    id: "feedback",
    label: ["状态与反馈", "Status & feedback"],
    description: ["呈现状态、进度、加载与通知。", "Show status, progress, loading, and notifications."],
    load: () => import("./feedback"),
    entries: [
      ["alert", "提示"],
      ["progress", "进度条"],
      ["skeleton", "骨架屏"],
      ["sonner", "通知", "Toast"],
      ["spinner", "加载指示"],
    ],
  },
  {
    id: "mascots",
    label: ["角色与品牌", "Mascots & branding"],
    description: ["在界面中使用 Doo 和品牌标识。", "Use Doo and the brand marks in your interface."],
    load: () => import("./doo-demo"),
    entries: [["doo", "变色龙吉祥物", "Doo"], ["doo-lesson", "课程反馈", "DooLesson"], ["brand-logo", "品牌标识", "BrandLogo"]],
  },
];

export const components = categories.flatMap((category) => category.entries.map(([id, chinese, title]) => ({
  id,
  chinese,
  title: title ?? id.split("-").map((word) => word === "otp" ? "OTP" : word[0].toUpperCase() + word.slice(1)).join(" "),
  category,
})));

export type CatalogComponent = (typeof components)[number];

export function findComponent(id: string) {
  return components.find((component) => component.id === id);
}
