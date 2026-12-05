import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/site/wordmark";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100dvh-9rem)] lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Wordmark size="sm" />
          </div>
          {children}
          <p className="mt-10 text-center text-xs leading-relaxed text-muted">
            By continuing you agree to our{" "}
            <Link href="/legal/terms" className="text-ink underline decoration-line underline-offset-4">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/legal/privacy" className="text-ink underline decoration-line underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="relative hidden border-l border-line lg:block">
        <Image
          src="/images/editorial.jpg"
          alt="A woman wearing fine gold jewellery in natural light"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
        <figure className="absolute inset-x-0 bottom-0 p-10 text-paper">
          <blockquote className="max-w-sm font-display text-2xl leading-snug">
            “The most sustainable piece of jewellery is the one already in the world, worn again.”
          </blockquote>
          <figcaption className="mt-4 text-2xs uppercase tracking-label text-paper/70">
            Mara Ellison · Founder
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
