import { tv, type VariantProps } from "tailwind-variants";

export const dropdownContent = tv({
  base: [
    "z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius)] border border-border bg-popover p-1 text-popover-foreground shadow-[var(--shadow-md)]",
  ],
});

export const dropdownItem = tv({
  base: [
    "relative flex cursor-pointer select-none items-center rounded-[var(--radius)] px-2 py-1.5 text-sm outline-none",
    "transition-colors hover:bg-accent hover:text-accent-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  ],
});

export const dropdownSeparator = tv({
  base: "-mx-1 my-1 h-px bg-muted",
});

export const dropdownLabel = tv({
  base: "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
});

export type DropdownContentVariants = VariantProps<typeof dropdownContent>;
export type DropdownItemVariants = VariantProps<typeof dropdownItem>;
