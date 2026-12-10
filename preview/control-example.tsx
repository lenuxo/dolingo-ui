import type { ReactNode } from "react";

export function ControlExample({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="grid min-w-0 grid-cols-1 content-start gap-3 pb-1">
      <h4 className="text-sm font-extrabold">{title}</h4>
      {children}
    </section>
  );
}
