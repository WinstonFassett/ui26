import { tv, type VariantProps } from "tailwind-variants";

export const tabsList = tv({
  base: ["text-muted-foreground"],
  variants: {
    variant: {
      pill: "inline-flex h-9 items-center justify-start rounded-[var(--radius)] bg-muted p-1",
      underline: "flex items-end gap-1 border-b border-border",
    },
  },
  defaultVariants: { variant: "underline" },
});

export const tabsTrigger = tv({
  base: [
    "inline-flex items-center justify-center whitespace-nowrap",
    "ring-offset-background transition-all cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  variants: {
    variant: {
      pill: [
        "rounded-[var(--radius)] px-3 py-1 text-sm font-medium",
        "not-data-[state=active]:hover:text-foreground not-data-[state=active]:active:bg-background/60",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-[var(--shadow-xs)]",
      ],
      underline: [
        "px-4 pt-3 pb-1.5 -mb-px",
        "text-sm font-medium",
        "border-b-[1.5px] border-transparent",
        "hover:text-foreground not-data-[state=active]:hover:border-foreground/20 not-data-[state=active]:active:border-foreground/40",
        "data-[state=active]:border-accent data-[state=active]:text-foreground",
      ],
    },
  },
  defaultVariants: { variant: "underline" },
});

export const tabsContent = tv({
  base: [
    "mt-2 ring-offset-background",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  ],
});

export type TabsVariants = VariantProps<typeof tabsList>;
