import { useId, useState, type MouseEvent } from "react";
import { Label } from "@/components/ui/label";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const pageSizes = [5, 10, 25].map((value) => ({ value, label: String(value) }));
const itemCount = 42;
const anchor = "#/components/pagination";

function pickPage(event: MouseEvent<HTMLAnchorElement>, page: number, setPage: (page: number) => void) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  setPage(page);
}

function NumberedPagination({ simple = false }: { simple?: boolean }) {
  const t = useText();
  const total = simple ? 5 : 8;
  const [page, setPage] = useState(simple ? 2 : 1);
  const start = simple ? 1 : Math.max(1, Math.min(total - 2, page - 1));
  const pages = Array.from({ length: simple ? total : 3 }, (_, index) => start + index);

  return (
    <div className="grid gap-3">
      <Pagination aria-label={simple ? t("简洁分页", "Simple pagination") : t("基础分页", "Basic pagination")}>
        <PaginationContent>
          {!simple && <PaginationItem><PaginationPrevious href={anchor} disabled={page === 1} onClick={(event) => pickPage(event, page - 1, setPage)} /></PaginationItem>}
          {start > 1 && <PaginationItem><PaginationEllipsis className="size-5 sm:size-9" /></PaginationItem>}
          {pages.map((number) => (
            <PaginationItem key={number}>
              <PaginationLink aria-label={t("第 " + number + " 页", "Page " + number)} href={anchor} isActive={number === page} onClick={(event) => pickPage(event, number, setPage)}>
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          {start + pages.length - 1 < total && <PaginationItem><PaginationEllipsis className="size-5 sm:size-9" /></PaginationItem>}
          {!simple && <PaginationItem><PaginationNext href={anchor} disabled={page === total} onClick={(event) => pickPage(event, page + 1, setPage)} /></PaginationItem>}
        </PaginationContent>
      </Pagination>
      <output className="text-center text-sm text-muted-foreground">{t(`第 ${page} 页，共 ${total} 页`, `Page ${page} of ${total}`)}</output>
    </div>
  );
}

function PaginationWithSelect() {
  const t = useText();
  const id = useId();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const pageCount = Math.ceil(itemCount / pageSize);
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, itemCount);

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Label htmlFor={id}>{t("每页条数", "Rows per page")}</Label>
          <Select<number> items={pageSizes} value={pageSize} onValueChange={(size) => {
            if (size === null) return;
            setPageSize(size);
            setPage(1);
          }}>
            <SelectTrigger id={id} size="sm"><SelectValue /></SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {pageSizes.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Pagination aria-label={t("结果分页", "Results pagination")} className="mx-0 w-fit">
          <PaginationContent>
            <PaginationItem><PaginationPrevious href={anchor} disabled={page === 1} onClick={(event) => pickPage(event, page - 1, setPage)} /></PaginationItem>
            <PaginationItem><PaginationNext href={anchor} disabled={page === pageCount} onClick={(event) => pickPage(event, page + 1, setPage)} /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
      <output className="text-sm text-muted-foreground">{t(`第 ${from}–${to} 条，共 ${itemCount} 条`, `Showing ${from}–${to} of ${itemCount} results`)}</output>
    </div>
  );
}

export function DemoPagination() {
  const t = useText();
  return (
    <div className="grid w-full min-w-0 gap-6 lg:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}><NumberedPagination /></ControlExample>
      <ControlExample title={t("仅页码", "Simple")}><NumberedPagination simple /></ControlExample>
      <div className="lg:col-span-2">
        <ControlExample title={t("带每页条数选择", "With Select")}><PaginationWithSelect /></ControlExample>
      </div>
    </div>
  );
}
