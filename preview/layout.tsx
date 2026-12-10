import { useText } from "@/hooks/use-dolingo-locale";
import { DemoAccordion, DemoCollapsible } from "./disclosure";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { DemoScrollArea } from "./scroll-area";
import { DemoSeparator } from "./separator";

function DemoResizable() {
  const t = useText();
  return (
    <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize="50%">
        <div className="p-4">{t("目录", "Contents")}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>
        <div className="p-4">{t("内容", "Content")}</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export default {
  "accordion": DemoAccordion,
  "collapsible": DemoCollapsible,
  "resizable": DemoResizable,
  "scroll-area": DemoScrollArea,
  "separator": DemoSeparator,
};
