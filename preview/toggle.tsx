import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, Bookmark, Grid2X2, Heart, Italic, List, Star, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type Choice = { value: string; label: string; body?: ReactNode };
const sizes = [
  ["sm", "小号", "Small"],
  ["default", "默认", "Default"],
  ["lg", "大号", "Large"],
] as const;

export function DemoToggle() {
  const t = useText();
  const [format, setFormat] = useState({bold:true,italic:false,underline:false});
  const choices = [
    {id:"bold",label:t("加粗", "Bold"),icon:Bold},
    {id:"italic",label:t("斜体", "Italic"),icon:Italic},
    {id:"underline",label:t("下划线", "Underline"),icon:Underline},
  ] as const;

  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("基础与图标", "Basic and icon only")}>
        <div className="flex flex-wrap gap-2">
          {choices.map(({id,label,icon:Icon}) => (
            <Toggle key={id} aria-label={label} pressed={format[id]} onPressedChange={(pressed) => setFormat((current) => ({...current,[id]:pressed}))}>
              <Icon aria-hidden="true" />
            </Toggle>
          ))}
        </div>
        <p className="rounded-xl bg-background p-3 text-sm" style={{
          fontWeight:format.bold ? 800 : 400, fontStyle:format.italic ? "italic" : "normal",
          textDecoration:format.underline ? "underline" : "none",
        }}>{t("格式预览", "Formatting preview")}</p>
      </ControlExample>
      <ControlExample title={t("描边与文字", "Outline and text")}>
        <div className="flex flex-wrap gap-2">
          <Toggle variant="outline"><Italic aria-hidden="true" data-icon="inline-start" />{t("斜体", "Italic")}</Toggle>
          <Toggle variant="outline"><Bookmark aria-hidden="true" data-icon="inline-start" />{t("书签", "Bookmark")}</Toggle>
        </div>
      </ControlExample>
      <ControlExample title={t("尺寸与普通按钮对照", "Sizes alongside buttons")}>
        {sizes.map(([size,zh,en]) => (
          <div key={size} className="flex flex-wrap items-center gap-2 pb-1">
            <Button size={size} variant="outline" onClick={() => setFormat({bold:true,italic:false,underline:false})}>{t("重置预览", "Reset preview")}</Button>
            <Toggle variant="outline" size={size}><Bookmark aria-hidden="true" data-icon="inline-start" />{t(zh,en)}</Toggle>
          </div>
        ))}
      </ControlExample>
      <ControlExample title={t("禁用与错误", "Disabled and invalid")}>
        <div className="flex flex-wrap gap-2">
          <Toggle disabled>{t("不可用", "Unavailable")}</Toggle>
          <Toggle variant="outline" disabled defaultPressed>{t("已锁定", "Locked")}</Toggle>
          <Toggle variant="outline" aria-invalid="true">{t("待确认", "Confirm")}</Toggle>
        </div>
      </ControlExample>
    </div>
  );
}

function ChoiceGroup({ choices, iconOnly, ...props }: Omit<ComponentProps<typeof ToggleGroup>, "children"> & {
  choices: Choice[];
  iconOnly?: boolean;
}) {
  return (
    <ToggleGroup {...props}>
      {choices.map(({value,label,body}) => (
        <ToggleGroupItem key={value} value={value} aria-label={iconOnly ? label : undefined}>
          {body}
          {!iconOnly && label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function ViewControls() {
  const t = useText();
  const [mode, setMode] = useState(["grid"]);
  const [filter, setFilter] = useState<string | null>("all");
  const [query, setQuery] = useState("");
  const rows = [
    { label:t("项目简报", "Project brief"), type:"document" },
    { label:t("封面图片", "Cover image"), type:"image" },
    { label:t("会议笔记", "Meeting notes"), type:"document" },
  ];
  const categories = [
    {value:"all",label:t("全部", "All")},
    {value:"document",label:t("文档", "Documents")},
    {value:"image",label:t("图片", "Images")},
  ];
  const results = rows.filter(({label,type}) => (filter === "all" || filter === type) && label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-4">
        <Input type="search" className="min-w-36 flex-1" aria-label={t("筛选文件", "Filter files")} value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select items={categories} value={filter} onValueChange={setFilter}>
          <SelectTrigger aria-label={t("文件分类", "File category")}><SelectValue /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {categories.map(({value,label}) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </SelectContent>
        </Select>
        <ChoiceGroup
          aria-label={t("视图样式", "View mode")}
          choices={[
            {value:"grid",label:t("网格", "Grid"),body:<Grid2X2 aria-hidden="true" />},
            {value:"list",label:t("列表", "List"),body:<List aria-hidden="true" />},
          ]}
          value={mode}
          onValueChange={(next) => { if (next.length) setMode(next); }}
          variant="outline"
          spacing={0}
          iconOnly
        />
      </div>
      {results.length ? (
        <ul className={mode[0] === "grid" ? "grid grid-cols-2 gap-2" : "grid gap-2"}>
          {results.map(({label}) => <li className="rounded-lg border border-border p-2 text-sm" key={label}>{label}</li>)}
        </ul>
      ) : <p role="status" className="text-sm text-muted-foreground">{t("没有匹配的文件。", "No matching files.")}</p>}
    </>
  );
}

function WeightPicker() {
  const t = useText();
  const [weight, setWeight] = useState(["400"]);
  const labels = [[300,t("细体","Light")],[400,t("常规","Normal")],[500,t("中等","Medium")],[700,t("粗体","Bold")]] as const;
  return (
    <>
      <ChoiceGroup
        aria-label={t("字重选择", "Font weight")}
        size="sm"
        variant="outline"
        className="flex-wrap"
        value={weight}
        onValueChange={(value) => { if(value.length) setWeight(value); }}
        choices={labels.map(([value,label]) => ({value:String(value),label,body:<span aria-hidden="true" style={{fontWeight:value}}>Aa</span>}))}
      />
      <p className="text-base" style={{fontWeight:Number(weight[0])}}>{t("字重预览", "Font weight preview")}</p>
    </>
  );
}

export function DemoToggleGroup() {
  const t = useText();
  const format = [
    {value:"bold",label:t("加粗", "Bold"),body:<Bold aria-hidden="true" />},
    {value:"italic",label:t("斜体", "Italic"),body:<Italic aria-hidden="true" />},
    {value:"underline",label:t("下划线", "Underline"),body:<Underline aria-hidden="true" />},
  ];
  const align = [
    {value:"left",label:t("左对齐", "Left"),body:<AlignLeft aria-hidden="true" />},
    {value:"center",label:t("居中", "Center"),body:<AlignCenter aria-hidden="true" />},
    {value:"right",label:t("右对齐", "Right"),body:<AlignRight aria-hidden="true" />},
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("多选与图标", "Multiple selection and icons")}>
        <ChoiceGroup aria-label={t("文字格式", "Text formatting")} choices={format} multiple spacing={1} iconOnly />
        <ChoiceGroup aria-label={t("收藏类型", "Favorites")} variant="outline" multiple size="sm" className="flex-wrap" choices={[
          {value:"star",label:t("星标", "Star"),body:<Star aria-hidden="true" />},
          {value:"love",label:t("喜欢", "Like"),body:<Heart aria-hidden="true" />},
          {value:"bookmark",label:t("书签", "Bookmark"),body:<Bookmark aria-hidden="true" />},
        ]} />
      </ControlExample>
      <ControlExample title={t("描边与间距", "Outline and spacing")}>
        <ChoiceGroup aria-label={t("相连的对齐控件", "Joined alignment")} variant="outline" choices={align} spacing={0} defaultValue={["left"]} iconOnly />
        <ChoiceGroup aria-label={t("带间距的对齐控件", "Spaced alignment")} variant="outline" choices={align} size="lg" spacing={2} defaultValue={["center"]} iconOnly />
      </ControlExample>
      <ControlExample title={t("筛选、日期和排序", "Filter, date range, and sort")}>
        <ChoiceGroup aria-label={t("状态筛选", "Status filter")} size="sm" variant="outline" className="flex-wrap" defaultValue={["all"]} choices={[
          {value:"all",label:t("全部","All")},{value:"live",label:t("进行中","Active")},{value:"done",label:t("已完成","Done")},
        ]} />
        <ChoiceGroup aria-label={t("日期范围", "Date range")} size="sm" className="flex-wrap" defaultValue={["today"]} choices={[
          {value:"today",label:t("今天","Today")},{value:"week",label:t("本周","This week")},{value:"month",label:t("本月","This month")},
        ]} />
        <ChoiceGroup aria-label={t("排序", "Sort")} size="sm" defaultValue={["new"]} choices={[
          {value:"new",label:t("最新","Newest")},{value:"old",label:t("最早","Oldest")},
        ]} />
      </ControlExample>
      <ControlExample title={t("竖向组合", "Vertical groups")}>
        <div className="flex flex-wrap items-start gap-3">
          <ChoiceGroup aria-label={t("竖向文字格式", "Vertical formatting")} orientation="vertical" choices={format} multiple iconOnly size="sm" />
          <ChoiceGroup aria-label={t("竖向对齐", "Vertical alignment")} orientation="vertical" choices={align} variant="outline" spacing={0} defaultValue={["left"]} size="sm" />
          <ChoiceGroup aria-label={t("禁用组", "Disabled group")} orientation="vertical" choices={align} variant="outline" defaultValue={["right"]} size="sm" disabled iconOnly />
        </div>
      </ControlExample>
      <ControlExample title={t("搭配输入框和选择框", "With input and select")}>
        <ViewControls />
      </ControlExample>
      <ControlExample title={t("字重选择", "Font weight selector")}>
        <WeightPicker />
      </ControlExample>
    </div>
  );
}
