"use client";

import { Children, useState, type ReactNode } from "react";
import { GlassTabs } from "@/components/liquid-glass";

const options = [
  { value: "all", label: "All" },
  { value: "stay", label: "Stay" },
  { value: "tours", label: "Tours" },
] as const;

export function GalleryViews({ children }: { children: ReactNode }) {
  const [view, setView] = useState<"all" | "stay" | "tours">("all");
  const panels = Children.toArray(children);
  return <>
    <div className="shell gallery-view-controls">
      <GlassTabs aria-label="Photographs to show" value={view} onValueChange={setView} options={options} size="lg" className="village-glass-tabs" />
    </div>
    <div className="gallery-view-panel" hidden={view === "tours"}>{panels[0]}</div>
    <div className="gallery-view-panel" hidden={view === "stay"}>{panels[1]}</div>
  </>;
}
