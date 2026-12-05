import type { Metadata } from "next";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui/surface";
import { ResendVerification } from "@/components/account/resend-verification";
import { ProfileForm } from "@/components/forms/profile-form";
import { requireUser } from "@/lib/auth";
import { getUserProfile } from "@/server/account";
import { formatDate, initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const sessionUser = await requireUser();
  const profile = await getUserProfile(sessionUser.id);
  if (!profile) return null;

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Profile</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Your details</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          How we address you, where we send updates and whether you hear from us beyond orders.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-surface px-5 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-sm text-paper">
          {initials(profile.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">{profile.name}</p>
          <p className="truncate text-xs text-muted">{profile.email}</p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {profile.emailVerifiedAt ? (
            <Badge tone="success">E-mail confirmed</Badge>
          ) : (
            <Badge tone="gold">Unconfirmed</Badge>
          )}
          <Badge tone="neutral">
            {profile.role === "ADMIN" ? "Atelier admin" : "Customer"}
          </Badge>
          <span className="text-2xs uppercase tracking-label text-muted">
            Since {formatDate(profile.createdAt)}
          </span>
        </div>
      </div>

      {!profile.emailVerifiedAt ? <ResendVerification /> : null}

      <Card>
        <CardHeader
          title="Personal information"
          description="Your name appears on order confirmations; your e-mail is used for sign-in."
        />
        <CardBody>
          <ProfileForm
            name={profile.name}
            email={profile.email}
            marketingOptIn={profile.marketingOptIn}
          />
        </CardBody>
      </Card>

      <div className="rounded-md border border-line bg-surface/60 px-4 py-3 text-xs leading-relaxed text-muted">
        Need this data in portable form? Download everything we hold from{" "}
        <a href="/account/settings" className="text-ink underline decoration-line underline-offset-4">
          Account settings
        </a>
        .
      </div>
    </div>
  );
}
