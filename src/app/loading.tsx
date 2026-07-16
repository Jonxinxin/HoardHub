import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return <div className="space-y-5"><Skeleton className="h-52 w-full rounded-[1.75rem]" /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="h-64 rounded-[1.4rem]" />)}</div></div>;
}
