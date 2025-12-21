import BreadCrumbs from "@/components/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProductBySlug } from "@/lib/actions";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  const title = product.name;
  const description =
    product.description ??
    `Achetez ${product.name} pour ${formatPrice(product.price)}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: product.imageUrl
        ? [{ url: product.imageUrl, alt: product.name }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.imageUrl ? [product.imageUrl] : undefined,
    },
  };
}

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Not found
  if (!product) return notFound();

  const breadcrumbs = [
    { label: "Products", href: "/" },
    {
      label: product.category?.name || "Category",
      href: `/categoy/${product.category?.slug}`,
    },
    {
      label: product?.name,
      href: `/product/${product?.slug}`,
      active: true,
    },
  ];

  return (
    <main className="container max-w-7xl mx-auto p-4">
      <BreadCrumbs items={breadcrumbs} />

      <Card className="shadow-none border border-gray-200/70">
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative aspect-video">
            <Image
              src={product.imageUrl || "/assets/empty.jpg"}
              alt={product.name}
              fill
              priority
              className="object-cover rounded-2xl"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <span className="font-semibold text-lg">
                {formatPrice(product.price)}
              </span>

              <Badge variant="outline">{product.category?.name || "..."}</Badge>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <h2 className="font-medium">Description</h2>
              <p className="text-muted-foreground text-sm">
                {product.description}
              </p>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <h2 className="font-medium">Availability</h2>
              <div className="flex items-center gap-2">
                {product.inventory > 0 ? (
                  <Badge variant="outline" className="text-green-600">
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="destructive">Out of stock</Badge>
                )}

                {product.inventory > 0 && (
                  <span className="text-xs text-gray-500">
                    ({product.inventory} items available)
                  </span>
                )}
              </div>
            </div>

            <Separator className="my-4" />

            <div>
              <Button
                disabled={product.inventory === 0}
                className="w-full rounded-xl h-12 hover:cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                {product.inventory > 0 ? "Add to cart" : "Out of Stock"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
