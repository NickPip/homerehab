/**
 * The site's one button system. Every button and button-styled link takes its classes from here,
 * so they all share shape, size, type and focus ring.
 *
 * Rules (from NN/g, Baymard, WCAG 2.2 and health.gov's Health Literacy Online guidance):
 * - One `primary` per screen area: the action we most want (almost always "call").
 *   Everything next to it is `secondary`, so the next step is never in doubt.
 * - Buttons look like buttons: a solid fill or a white face with a visible border and a light
 *   shadow. No thin-outline "ghost" buttons: they draw less attention and less confidence.
 *   On photos and dark panels use `secondaryOnDark`, which keeps a fill and a clear border.
 * - 16px label text and at least 44px height (48–52px for main actions): many visitors are older
 *   patients or their families.
 * - Labels say what happens: "Call", "Request a home visit", never a bare "Learn more".
 */

export type ButtonVariant = "primary" | "secondary" | "secondaryOnDark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-base leading-tight " +
  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "disabled:cursor-wait disabled:opacity-70";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#227243] text-white shadow-sm hover:bg-[#1b6038] active:bg-[#174f30] focus-visible:ring-[#227243]",
  secondary:
    "border border-slate-300 bg-white text-[#2C6B8E] shadow-sm hover:border-[#2C6B8E]/50 hover:bg-slate-50 " +
    "active:bg-slate-100 focus-visible:ring-[#2C6B8E]",
  secondaryOnDark:
    "border border-white/60 bg-white/15 text-white shadow-sm backdrop-blur-sm hover:bg-white/25 " +
    "active:bg-white/30 focus-visible:ring-white focus-visible:ring-offset-slate-900",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2",
  md: "min-h-[48px] px-6 py-2.5",
  lg: "min-h-[52px] px-7 py-3",
};

/** Classes for a button or a link styled as one. `extra` adds layout classes (width, margins). */
export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = "",
): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

/** Icon colours for messenger buttons on the white `secondary` face (both ≥ 3:1 on white). */
export const messengerIconClass = {
  whatsapp: "text-[#1e6f3c]",
  viber: "text-[#5842bf]",
} as const;
