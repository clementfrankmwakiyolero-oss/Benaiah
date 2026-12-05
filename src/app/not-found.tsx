import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page not found",
  description: "The page you were looking for has moved or no longer exists.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-[5rem] leading-none text-gold/30">404</p>
      <h1 className="mt-4 text-[2rem] leading-tight sm:text-[2.5rem]">
        This page is not at the bench.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be out of date, or the piece may have been archived. The collection and the
        atelier are both a click away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className={buttonClass("primary", "md")}>
          Browse the collection
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </Link>
        <Link href="/" className={buttonClass("secondary", "md")}>
          Return home
        </Link>
      </div>
    </div>
  );
}
