import { Card, CardFooter, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

const ProductCardSkeleton = () => {
  return (
    <Card className="pt-0 overflow-hidden border-none shadow-none bg-transparent">
      <div className="relative aspect-video bg-muted">
        <Skeleton className="h-full w-full" />
      </div>

      <CardHeader className="px-0">
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-6 w-4/5" />
      </CardHeader>

      <CardFooter className="flex items-center justify-between px-0">
        <Skeleton className="h-5 w-20" />
      </CardFooter>
    </Card>
  );
};

export default ProductCardSkeleton;
