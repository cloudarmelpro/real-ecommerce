import BreadCrumbSkeleton from "@/components/BreadCunbSkeleton";
import ProductSkeleton from "@/components/product/ProductSkeleton";

export default function Loading() {
  return (
    <main className="container max-w-7xl mx-auto p-4">
      <BreadCrumbSkeleton />
      <ProductSkeleton />
    </main>
  );
}
