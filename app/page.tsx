import ProductCard from "@/components/product/ProductCard";
import { prisma } from "@/lib/prisma";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Suspense } from "react";
import ProductSkeleton from "@/components/product/ProductSkeleton";
import BreadCrumbs from "@/components/breadcrumb";

type searchParams = Promise<{ [key: string]: string | string[] | undefined }>;
const pageSize = 6;

async function Products({ page }: { page: number }) {
  const skip = (page - 1) * pageSize;

  // Fetch products from mock data
  const products = await prisma.product.findMany({
    skip,
    take: pageSize,
    orderBy: {
      id: "asc",
    },
  });

  return (
    <>
      <BreadCrumbs items={[{ label: "Products", href: "/" }]} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default async function Home(props: { searchParams: searchParams }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const total = await prisma.product.count();
  const totalPages = Math.ceil(total / pageSize);

  return (
    <main className="container max-w-7xl mx-auto p-4">
      <Suspense key={page} fallback={<ProductSkeleton />}>
        <Products page={page} />
      </Suspense>

      <Pagination className="mt-8 justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href={`?page=${page - 1}`} />
          </PaginationItem>

          {Array.from({ length: totalPages }).map((_, i) => (
            <PaginationItem key={i}>
              <PaginationLink href={`?page=${i + 1}`} isActive={page === i + 1}>
                {i + 1}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext href={`?page=${page + 1}`} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </main>
  );
}
