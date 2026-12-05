import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { mark: 24, name: "text-[0.78rem] tracking-[0.2em]", suffix: "text-[0.42rem] tracking-[0.24em]" },
  md: { mark: 34, name: "text-[1rem] tracking-[0.2em]", suffix: "text-[0.5rem] tracking-[0.28em]" },
  lg: { mark: 46, name: "text-[1.3rem] tracking-[0.2em]", suffix: "text-[0.58rem] tracking-[0.3em]" },
} as const;

export function Wordmark({
  className,
  href = "/",
  size = "md",
}: {
  className?: string;
  href?: string;
  size?: "sm" | "md" | "lg";
}) {
  const scale = sizes[size];

  return (
    <Link
      href={href}
      aria-label="Benaiah Jewelry Architects — home"
      className={cn("group inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-75", className)}
    >
      <Image
        src="/logo-mark.svg"
        alt=""
        width={scale.mark}
        height={scale.mark}
        priority
        unoptimized
        className="shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display uppercase", scale.name)}>Benaiah</span>
        <span className={cn("mt-1 uppercase text-muted", scale.suffix)}>Jewelry Architects</span>
      </span>
    </Link>
  );
}
