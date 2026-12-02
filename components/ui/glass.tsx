import { cva } from "class-variance-authority"

export const glassVariants = cva(
  "border backdrop-blur-md transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-black/40",
        subtle:
          "border-black/5 bg-white/40 dark:border-white/5 dark:bg-black/25",
        ios:
          "border-white/40 bg-white/55 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_8px_30px_rgba(0,0,0,0.06)] dark:border-white/15 dark:bg-neutral-900/55 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.3)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)
