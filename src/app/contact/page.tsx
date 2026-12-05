import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CommissionForm } from "@/components/forms/commission-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact the atelier",
  description:
    "Book an appointment, ask about a piece or start a bespoke commission. Benaiah Atelier, 14 Linen Lane, Clerkenwell, London.",
  path: "/contact",
});

const details = [
  {
    icon: MapPin,
    label: "Atelier",
    lines: ["14 Linen Lane", "Clerkenwell, London EC2A 4RH"],
  },
  {
    icon: Clock,
    label: "Opening hours",
    lines: ["Monday–Friday, 10am–6pm", "Saturdays by arrangement"],
  },
  {
    icon: Mail,
    label: "E-mail",
    lines: ["atelier@benaiah.example"],
    href: "mailto:atelier@benaiah.example",
  },
  {
    icon: Phone,
    label: "Telephone",
    lines: ["+44 20 7123 4567"],
    href: "tel:+442071234567",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-2xl text-[2.4rem] leading-[1.06] sm:text-[3rem]">
            Come in, or write to us.
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            Appointments are unhurried and there is never a charge for a conversation. If you cannot
            visit, we can show pieces by video and post a sizing set anywhere in the world.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-16">
        <div>
          <div className="grid gap-6 sm:grid-cols-2">
            {details.map((detail) => (
              <div key={detail.label} className="border-t border-line pt-4">
                <detail.icon className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-2.5 text-2xs uppercase tracking-label text-muted">{detail.label}</p>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="mt-1 block text-sm text-ink transition-colors hover:text-gold"
                  >
                    {detail.lines[0]}
                  </a>
                ) : (
                  detail.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm leading-relaxed text-ink">
                      {line}
                    </p>
                  ))
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-lg border border-line bg-surface">
            <div className="relative h-56 bg-[radial-gradient(circle_at_30%_30%,rgb(var(--gold-soft)),transparent_60%)]">
              <div className="absolute inset-0 opacity-[0.18]" aria-hidden="true">
                <svg width="100%" height="100%" aria-hidden="true">
                  <defs>
                    <pattern id="map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                </svg>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="flex h-3 w-3 items-center justify-center rounded-full bg-gold ring-4 ring-gold/20" />
                <p className="mt-3 font-display text-lg text-ink">Benaiah Atelier</p>
                <p className="text-xs text-muted">Clerkenwell · five minutes from Farringdon</p>
              </div>
            </div>
            <div className="border-t border-line px-5 py-4 text-xs leading-relaxed text-muted">
              Nearest stations: Farringdon (6 min), Barbican (8 min). There is a step at the
              entrance — please tell us if you need step-free access and we will meet you.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6 shadow-card lg:p-8">
          <h2 className="text-xl">Enquire about a commission</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tell us roughly what you have in mind. If you own stones or metal you would like used,
            mention it — we will ask for photographs in our reply.
          </p>
          <div className="mt-6">
            <CommissionForm />
          </div>
        </div>
      </div>
    </>
  );
}
