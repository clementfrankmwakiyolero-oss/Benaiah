import { forwardRef } from "react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = {
  base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 ease-smooth disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.99]",
  variants: {
    primary:
      "bg-ink text-paper hover:bg-ink/90 shadow-sm",
    gold: "bg-gold text-white hover:bg-gold/90 shadow-sm",
    secondary:
      "bg-surface text-ink border border-line hover:border-ink/25 hover:bg-paper",
    outline:
      "border border-ink/20 text-ink hover:border-ink/45 hover:bg-ink/[0.03]",
    ghost: "text-ink hover:bg-ink/[0.05]",
    danger: "bg-danger text-white hover:bg-danger/90",
    link: "text-ink underline-offset-4 hover:underline p-0 h-auto",
  },
  sizes: {
    sm: "h-9 px-3.5 text-[0.8125rem]",
    md: "h-11 px-5",
    lg: "h-12 px-6 text-[0.9375rem]",
    icon: "h-9 w-9",
  },
} as const;

export type ButtonVariant = keyof typeof buttonStyles.variants;
export type ButtonSize = keyof typeof buttonStyles.sizes;

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(
    buttonStyles.base,
    buttonStyles.variants[variant],
    size === "icon" || size === "sm" ? buttonStyles.sizes[size] : buttonStyles.sizes[size],
    className,
  );
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", loading, children, disabled, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-current border-t-transparent"
            aria-hidden="true"
          />
          <span>Working…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export function ButtonLink({ className, variant = "primary", size = "md", ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
