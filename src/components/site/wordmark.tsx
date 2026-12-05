import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  href = "/",
  size = "md",
}: {
  className?: string;
  href?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-[0.72rem] tracking-[0.3em]",
    md: "text-[0.9rem] tracking-[0.34em]",
    lg: "text-[1.05rem] tracking-[0.4em]",
  };
  return (
    <Link
      href={href}
      aria-label="Benaiah — home"
      className={cn(
        "font-display uppercase leading-none text-ink transition-opacity hover:opacity-70",
        sizes[size],
        className,
      )}
    >
      Benaiah
    </Link>
  );
}
