import { tv, type VariantProps } from "tailwind-variants";

export const tooltipContent = tv({
  base: [
    "z-50 overflow-hidden rounded-[var(--radius)] border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-[var(--shadow-md)]",
  ],
});

export type TooltipVariants = VariantProps<typeof tooltipContent>;
