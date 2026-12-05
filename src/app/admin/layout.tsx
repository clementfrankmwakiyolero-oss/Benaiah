import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata = {
  title: { default: "Atelier admin", template: "%s · Atelier admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/admin");
  if (user.role !== "ADMIN") redirect("/account");

  const openOrders = await prisma.order.count({
    where: { status: { in: ["PENDING", "CONFIRMED", "IN_ATELIER"] } },
  });

  return (
    <div className="border-t border-line bg-paper">
      <div className="container-page py-8 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[190px_1fr] lg:gap-10">
          <aside>
            <AdminNav openOrders={openOrders} />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
