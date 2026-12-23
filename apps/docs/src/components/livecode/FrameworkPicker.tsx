"use client";

import { cn } from "@/lib/utils";
import { FRAMEWORKS, FRAMEWORK_LABELS } from "@/lib/spec-to-code";
import { useFw } from "./fw-store";

export function FrameworkPicker({ className }: { className?: string }) {
  const [fw, setFw] = useFw();

  return (
    <div className={cn("inline-flex items-center rounded-[var(--radius)] overflow-hidden border border-border bg-card", className)}>
      <span className="px-3 py-1.5 text-xs font-medium text-muted-foreground border-r border-border">
        framework
      </span>
      {FRAMEWORKS.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => setFw(f)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium transition-colors",
            fw === f
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {FRAMEWORK_LABELS[f]}
        </button>
      ))}
    </div>
  );
}
