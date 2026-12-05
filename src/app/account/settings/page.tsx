import type { Metadata } from "next";
import { Download, LogOut } from "lucide-react";
import { requireUser, listSessions } from "@/lib/auth";
import { signOutAction } from "@/server/actions/auth";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui/surface";
import { PasswordForm } from "@/components/forms/password-form";
import { DeleteAccountForm } from "@/components/forms/delete-account-form";
import { RevokeSessionsButton } from "@/components/account/session-actions";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const sessions = await listSessions(user.id);

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Settings</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Security &amp; data</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Passwords, active sessions and the data we hold about you.
        </p>
      </header>

      <Card>
        <CardHeader
          title="Password"
          description="Use a long, unique password. We hash it with bcrypt and never store it in readable form."
        />
        <CardBody>
          <PasswordForm />
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Active sessions"
          description="Where you are signed in. Revoke anything you do not recognise."
          action={<RevokeSessionsButton />}
        />
        <ul className="divide-y divide-line">
          {sessions.map((session) => (
            <li key={session.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-[0.8125rem] text-ink">
                  {session.userAgent?.slice(0, 68) ?? "Unknown device"}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Signed in {formatDateTime(session.createdAt)}
                  {session.ipAddress && session.ipAddress !== "unknown" ? ` · ${session.ipAddress}` : ""}
                </p>
              </div>
              {session.current ? <Badge tone="success">This device</Badge> : <Badge>Active</Badge>}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardHeader
          title="Your data"
          description="Download a JSON copy of your account, orders, wishlist, notifications and enquiries."
        />
        <CardBody className="flex flex-wrap items-center gap-3">
          <a
            href="/api/account/export"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-3.5 text-[0.8125rem] text-ink transition-colors hover:border-ink/30"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            Download my data
          </a>
          <form action={signOutAction}>
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              Sign out
            </Button>
          </form>
        </CardBody>
      </Card>

      <Card className="border-danger/25">
        <CardHeader
          title="Delete account"
          description="Permanently remove your profile and preferences. Retained order records are anonymised."
        />
        <CardBody>
          <DeleteAccountForm />
        </CardBody>
      </Card>
    </div>
  );
}
