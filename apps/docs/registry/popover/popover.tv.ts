import { tv, type VariantProps } from "tailwind-variants";

export const popoverContent = tv({
  base: [
    "z-50 w-72 rounded-[var(--radius)] border border-border bg-popover p-4 text-popover-foreground shadow-[var(--shadow-md)] outline-none",
  ],
});

export type PopoverVariants = VariantProps<typeof popoverContent>;
