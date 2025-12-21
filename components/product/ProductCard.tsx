import { Product } from "@/app/generated/prisma";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="pt-0 overflow-hidden border-none shadow-none bg-transparent">
        <div className="relative aspect-video">
          <Image
            src={product.imageUrl || `/assets/empty.jpg`}
            alt={product.name}
            fill
            className="object-cover rounded-2xl"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <CardHeader className="px-0">
          <CardTitle className="text-base font-medium leading-tight">
            {product.name}
          </CardTitle>
          <CardDescription className="text-sm line-clamp-2">
            {product.description}
          </CardDescription>
        </CardHeader>

        <CardFooter className="px-0">
          <p className="text-sm font-semibold">{formatPrice(product.price)}</p>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;
