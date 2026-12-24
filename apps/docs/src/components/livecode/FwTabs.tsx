import { cn } from "@/lib/utils";
import { FRAMEWORKS, FRAMEWORK_LABELS, type Framework } from "@/lib/spec-to-code";

export function FwTabs({
  fw,
  setFw,
  fileLabel,
  className,
}: {
  fw: Framework;
  setFw: (fw: Framework) => void;
  fileLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-stretch overflow-x-auto border-b border-border", className)}>
      {FRAMEWORKS.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => setFw(f)}
          className={cn(
            "shrink-0 whitespace-nowrap px-3 py-2 text-xs font-medium",
            "border-b-[1.5px] transition-colors",
            fw === f
              ? "border-accent text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          {FRAMEWORK_LABELS[f]}
        </button>
      ))}
      <span className="flex-1" />
      {fileLabel && (
        <span className="hidden self-center whitespace-nowrap px-3 font-mono text-[11px] lowercase text-muted-foreground sm:inline">
          {fileLabel}
        </span>
      )}
    </div>
  );
}
