import { Skeleton } from "@/components/ui/skeleton";

const BreadCrumbSkeleton = () => {
  return (
    <div className="flex items-center gap-2 mb-6">
      {/* Home icon */}
      <Skeleton className="h-5 w-5 rounded-md" />

      {/* Separator */}
      <Skeleton className="h-4 w-4 rounded-full opacity-60" />

      {/* Level 1 */}
      <Skeleton className="h-4 w-20 rounded-md" />

      {/* Separator */}
      <Skeleton className="h-4 w-4 rounded-full opacity-60" />

      {/* Level 2 */}
      <Skeleton className="h-4 w-28 rounded-md" />
    </div>
  );
};

export default BreadCrumbSkeleton;
