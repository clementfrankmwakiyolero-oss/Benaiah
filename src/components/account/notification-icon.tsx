import { Bell, Gem, Package, UserRound } from "lucide-react";

export function notificationIcon(type: string) {
  const className = "h-4 w-4";
  const strokeWidth = 1.6;
  switch (type) {
    case "ORDER":
      return <Package className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "COMMISSION":
      return <Gem className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "ACCOUNT":
      return <UserRound className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Bell className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
