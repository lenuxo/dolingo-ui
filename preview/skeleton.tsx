import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoSkeleton() {
  const t = useText();

  return (
    <div className="grid min-w-0 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      <ControlExample title={t("头像", "Avatar")}>
        <div className="flex items-center gap-4">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="grid w-38 min-w-0 gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </ControlExample>
      <ControlExample title={t("文本", "Text")}>
        <div className="grid max-w-96 gap-2.5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </ControlExample>
      <ControlExample title={t("表单", "Form")}>
        <div className="grid max-w-96 gap-x-3 gap-y-2 sm:grid-cols-2">
          <div className="grid gap-2"><Skeleton className="h-4 w-20" /><Skeleton className="h-10 w-full" /></div>
          <div className="grid gap-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
          <Skeleton className="mt-1 h-9 w-24 sm:col-span-2" />
        </div>
      </ControlExample>
      <ControlExample title={t("卡片", "Card")}>
        <Card aria-hidden="true" size="sm" className="max-w-sm border">
          <CardHeader className="gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent><Skeleton className="aspect-square w-full" /></CardContent>
        </Card>
      </ControlExample>
      <div className="min-w-0 lg:col-span-2">
        <ControlExample title={t("表格", "Table")}>
          <div className="min-w-0 overflow-hidden rounded-[14px] border border-border">
            <Table aria-hidden="true" className="table-fixed">
              <TableBody>
                {Array.from({ length: 4 }, (_, row) => (
                  <TableRow key={row}>
                    <TableCell><Skeleton className="h-4 w-4/5" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-2/3" /></TableCell>
                    <TableCell><Skeleton className="ms-auto h-4 w-3/5" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ControlExample>
      </div>
    </div>
  );
}
