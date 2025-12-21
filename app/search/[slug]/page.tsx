import BreadCrumbs from "@/components/breadcrumb";
import CategorySidebar from "@/components/category/sidebar-category";
import ProductCard from "@/components/product/ProductCard";
import ProductSkeleton from "@/components/product/ProductSkeleton";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}

async function ProductsResult({ slug, sort }: { slug: string; sort?: string }) {
  let orderBy: Record<string, "asc" | "desc"> | undefined = undefined;

  if (sort === "price-asc") {
    orderBy = { price: "asc" };
  } else if (sort === "price-desc") {
    orderBy = { price: "desc" };
  }

  const products = await prisma.product.findMany({
    where: {
      category: {
        slug,
      },
    },
    ...(orderBy ? { orderBy } : {}),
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

export default async function CategoryParamsPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const { sort } = await searchParams;
  const category = await prisma.category.findUnique({
    where: {
      slug,
    },

    select: {
      name: true,
      slug: true,
    },
  });

  if (!category) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Products", href: "/" },
    {
      label: `${category.name}`,
      href: `/search/${category.slug}`,
    },
  ];

  return (
    <>
      <BreadCrumbs items={breadcrumbs} />
      <div className="flex gap-3 text-sm mb-8">
        <Link href={`/search/${slug}`}>Latest</Link>
        <Link href={`/search/${slug}?sort=price-asc`}>Price: Low to High</Link>
        <Link href={`/search/${slug}?sort=price-desc`}>Price: High to Low</Link>
      </div>

      {/* Product Resultat */}
      <Suspense key={`${slug}-${sort}`} fallback={<ProductSkeleton />}>
        <ProductsResult slug={slug} sort={sort} />
      </Suspense>
    </>
  );
}
