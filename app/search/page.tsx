import BreadCrumbs from "@/components/breadcrumb";
import ProductCard from "@/components/product/ProductCard";
import ProductSkeleton from "@/components/product/ProductSkeleton";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{ query?: string }>;
}

async function ProductsResult({ query }: { query: string }) {
  // Fetch products from mock data
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ],
    },
    take: 18,
  });

  if (!products || products.length === 0) {
    return (
      <div className="text-muted-foreground text-center">No product found</div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default async function SearchParamsPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.query?.trim() ?? "";

  const breadcrumbs = [
    { label: "Products", href: "/" },
    {
      label: `Result for "${query}"`,
      href: `/search?query=${encodeURIComponent(query)}`,
    },
  ];

  return (
    <>
      <BreadCrumbs items={breadcrumbs} />

      <Suspense key={query} fallback={<ProductSkeleton />}>
        <ProductsResult query={query} />
      </Suspense>
    </>
  );
}
