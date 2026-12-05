import { Skeleton } from "@/components/ui/surface";

export default function AccountLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading your account">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-9 w-64" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-24 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-40 rounded-lg" />
      <Skeleton className="h-32 rounded-lg" />
    </div>
  );
}
