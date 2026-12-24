import { tv, type VariantProps } from "tailwind-variants";

export const button = tv({
  base: [
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap select-none bg-transparent text-foreground",
    "rounded-[var(--radius)] text-sm font-medium tracking-[-0.005em]",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active:translate-y-px",
    "outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:ring-[1.5px] aria-invalid:ring-destructive aria-invalid:ring-offset-2 aria-invalid:ring-offset-background",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
  ],
  variants: {
    variant: {
      default:
        "bg-primary text-primary-foreground shadow-[var(--highlight-inset),var(--shadow-xs)] hover:bg-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:shadow-[var(--highlight-inset),var(--shadow-sm)]",
      secondary:
        "bg-secondary text-secondary-foreground border border-border hover:bg-[color-mix(in_oklab,var(--secondary)_92%,var(--foreground))] hover:border-foreground/20 hover:shadow-[var(--highlight-inset),var(--shadow-xs)]",
      outline:
        "border border-border bg-transparent hover:bg-muted hover:border-foreground/30 hover:text-foreground",
      ghost:
        "hover:bg-muted hover:text-foreground",
      destructive:
        "bg-destructive text-destructive-foreground shadow-[var(--highlight-inset),var(--shadow-xs)] hover:bg-[color-mix(in_oklab,var(--destructive)_88%,var(--foreground))] hover:shadow-[var(--highlight-inset),var(--shadow-sm)] focus-visible:ring-destructive",
    },
    size: {
      default: "h-8 px-3",
      sm: "h-7 px-2.5 text-xs",
      lg: "h-9 px-4",
      icon: "h-8 w-8",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type ButtonVariants = VariantProps<typeof button>;
