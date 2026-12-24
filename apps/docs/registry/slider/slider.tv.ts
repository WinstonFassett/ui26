import { tv, type VariantProps } from "tailwind-variants";

export const slider = tv({
  base: [
    "w-full cursor-pointer accent-primary",
    "h-2 rounded-[var(--radius-pill,9999px)] appearance-none bg-muted transition-colors duration-150",
    "enabled:hover:bg-[color-mix(in_oklab,var(--muted)_80%,var(--foreground))]",
    "focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
});

export type SliderVariants = VariantProps<typeof slider>;
