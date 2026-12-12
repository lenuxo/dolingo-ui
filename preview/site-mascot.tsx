import { Doo } from "@/components/ui/doo";
import "./site-mascot.css";

export function SiteMascot({ scene }: { scene: "search" | "guide" | "brand" }) {
  return <Doo className="site-mascot" data-scene={scene} pose={scene === "search" ? "empty" : "default"}
    style={{ width: undefined, display: "block" }} animated={scene !== "guide"} interactive={scene === "brand"} />;
}
