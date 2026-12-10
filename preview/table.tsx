import { useState } from "react";
import { Ellipsis } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const files = [
  { name: "brief.pdf", size: 2.4, author: "Alex", kind: "PDF" },
  { name: "cover.webp", size: 1.8, author: "Morgan", kind: "WebP" },
  { name: "notes.md", size: 0.6, author: "Riley", kind: "Markdown" },
];

const people = ["Alex Morgan", "Riley Tan", "Jordan Liu"];

const quantityItems = [
  { id: "notebook", price: 8, quantity: "2", names: ["笔记本", "Notebook"] },
  { id: "stand", price: 24, quantity: "1", names: ["桌面支架", "Desk stand"] },
  { id: "cable", price: 6, quantity: "3", names: ["连接线", "Cable"] },
] as const;

function FileTable({ footer = false }: { footer?: boolean }) {
  const t = useText();
  const locale = useDolingoLocale();
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const label = footer ? t("文件用量", "File storage") : t("最近文件列表", "Recent file list");

  return (
    <Table
      className="min-w-88"
      containerProps={{ tabIndex: 0, role: "region", "aria-label": t("滚动查看文件列", "Scroll to view file columns") }}
    >
      <TableCaption>{label}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{t("文件", "File")}</TableHead>
          <TableHead scope="col">{t("格式", "Format")}</TableHead>
          <TableHead scope="col">{t("上传者", "Uploaded by")}</TableHead>
          <TableHead scope="col" className="text-end">{t("大小", "Size")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {files.map(({ name, kind, author, size }) => (
          <TableRow key={name}>
            <TableCell className="font-semibold">{name}</TableCell>
            <TableCell>{kind}</TableCell>
            <TableCell>{author}</TableCell>
            <TableCell className="text-end tabular-nums">{format.format(size)} MB</TableCell>
          </TableRow>
        ))}
      </TableBody>
      {footer && (
        <TableFooter>
          <TableRow>
            <TableHead scope="row" colSpan={3} className="h-auto p-3 text-sm font-bold tracking-normal normal-case">{t("合计", "Total")}</TableHead>
            <TableCell className="text-end tabular-nums">{format.format(files.reduce((total, file) => total + file.size, 0))} MB</TableCell>
          </TableRow>
        </TableFooter>
      )}
    </Table>
  );
}

function SimpleTable() {
  const t = useText();

  return (
    <Table aria-label={t("导出格式", "Export formats")}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{t("导出格式", "Format")}</TableHead>
          <TableHead scope="col">{t("用途", "Use")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[["PDF", t("交付文档", "Hand-off document")], ["SVG", t("矢量素材", "Vector asset")], ["CSV", t("数据导出", "Data export")]].map(([format, use]) => (
          <TableRow key={format}>
            <TableCell className="font-semibold">{format}</TableCell>
            <TableCell className="whitespace-normal">{use}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function StatusTable() {
  const t = useText();
  const [selected, setSelected] = useState<string[]>([]);
  const projects = [
    { name: t("周刊", "Weekly brief"), status: t("已发布", "Published"), badge: "default" },
    { name: t("素材库", "Asset library"), status: t("审核中", "In review"), badge: "secondary" },
    { name: t("组件指南", "Component guide"), status: t("草稿", "Draft"), badge: "outline" },
  ] as const;

  return (
    <Table aria-label={t("项目状态", "Project status")}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className="w-10">
            <Checkbox
              aria-label={t("选择所有项目", "Select all projects")}
              checked={selected.length === projects.length}
              indeterminate={selected.length > 0 && selected.length < projects.length}
              onCheckedChange={(checked) => setSelected(checked ? projects.map(({ name }) => name) : [])}
            />
          </TableHead>
          <TableHead scope="col">{t("项目", "Project")}</TableHead>
          <TableHead scope="col">{t("状态", "Status")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map(({ name, status, badge }) => {
          const checked = selected.includes(name);
          return (
            <TableRow key={name} data-state={checked ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={t("选择" + name, "Select " + name)}
                  checked={checked}
                  onCheckedChange={(next) => setSelected((current) => next ? [...current, name] : current.filter((entry) => entry !== name))}
                />
              </TableCell>
              <TableCell className="font-semibold whitespace-normal">{name}</TableCell>
              <TableCell><Badge variant={badge}>{status}</Badge></TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function ActionsTable() {
  const t = useText();
  const [archived, setArchived] = useState<string[]>([]);

  return (
    <Table aria-label={t("文件操作", "File actions")}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{t("文件", "File")}</TableHead>
          <TableHead scope="col">{t("状态", "Status")}</TableHead>
          <TableHead scope="col" className="w-12"><span className="sr-only">{t("操作", "Actions")}</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {files.map(({ name }) => {
          const isArchived = archived.includes(name);
          return (
            <TableRow key={name}>
              <TableCell className="font-semibold">{name}</TableCell>
              <TableCell>{isArchived ? t("已归档", "Archived") : t("可用", "Active")}</TableCell>
              <TableCell className="py-1.5 text-end">
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={t(name + " 的操作", "Actions for " + name)} />}>
                    <Ellipsis aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setArchived((current) => isArchived ? current.filter((file) => file !== name) : [...current, name])}>
                      {isArchived ? t("还原文件", "Restore file") : t("归档文件", "Archive file")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function AccessTable() {
  const t = useText();
  const roles = [{ value: "viewer", label: t("查看者", "Viewer") }, { value: "editor", label: t("编辑者", "Editor") }];

  return (
    <Table aria-label={t("成员权限", "Member access")}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{t("成员", "Member")}</TableHead>
          <TableHead scope="col">{t("权限", "Access")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((name, index) => (
          <TableRow key={name}>
            <TableCell className="font-semibold whitespace-normal">{name}</TableCell>
            <TableCell className="py-1.5">
              <Select items={roles} defaultValue={index === 0 ? "editor" : "viewer"}>
                <SelectTrigger size="sm" aria-label={t(name + " 的权限", "Access for " + name)}><SelectValue /></SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {roles.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function QuantityTable() {
  const t = useText();
  const locale = useDolingoLocale();
  const format = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const [quantities, setQuantities] = useState<Record<string, string>>(() => Object.fromEntries(quantityItems.map(({ id, quantity }) => [id, quantity])));
  const rows = quantityItems.map((item) => ({ ...item, total: item.price * Number(quantities[item.id]) }));

  return (
    <Table aria-label={t("订购数量", "Order quantities")}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{t("物品", "Item")}</TableHead>
          <TableHead scope="col">{t("数量", "Quantity")}</TableHead>
          <TableHead scope="col" className="text-end">{t("小计", "Subtotal")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ id, names: [zh, en], total }) => (
          <TableRow key={id}>
            <TableCell className="font-semibold whitespace-normal">{t(zh, en)}</TableCell>
            <TableCell className="w-21 py-1.5">
              <Input
                aria-label={t(zh + "数量", en + " quantity")}
                type="number"
                min={0}
                max={99}
                step={1}
                value={quantities[id]}
                onChange={(event) => {
                  const input = event.currentTarget;
                  const quantity = input.value === "" ? "" : String(Math.min(99, Math.max(0, Math.trunc(input.valueAsNumber))));
                  setQuantities((current) => ({ ...current, [id]: quantity }));
                }}
                className="h-10 px-2"
              />
            </TableCell>
            <TableCell className="text-end tabular-nums">{format.format(total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={2} className="h-auto p-3 text-sm font-bold tracking-normal normal-case">{t("合计", "Total")}</TableHead>
          <TableCell className="text-end tabular-nums">{format.format(rows.reduce((total, row) => total + row.total, 0))}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function DemoTable() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}><FileTable /></ControlExample>
      <ControlExample title={t("带表尾", "With Footer")}><FileTable footer /></ControlExample>
      <ControlExample title={t("简洁", "Simple")}><SimpleTable /></ControlExample>
      <ControlExample title={t("带徽标", "With Badges")}><StatusTable /></ControlExample>
      <ControlExample title={t("带行操作", "With Actions")}><ActionsTable /></ControlExample>
      <ControlExample title={t("带选择框", "With Select")}><AccessTable /></ControlExample>
      <ControlExample title={t("带输入框", "With Input")}><QuantityTable /></ControlExample>
    </div>
  );
}
