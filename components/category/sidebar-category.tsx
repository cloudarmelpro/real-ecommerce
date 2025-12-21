import Link from "next/link";
import { prisma } from "@/lib/prisma";

const CategorySidebar = async ({
  activeCategory,
}: {
  activeCategory?: string;
}) => {
  const categories = await prisma.category.findMany({
    select: {
      name: true,
      slug: true,
    },
    orderBy: {
      name: "asc",
    },
  });
  return (
    <div className="w-[125px] flex-none">
      <h3 className="text-xs text-muted-foreground mb-2 uppercase">
        Collections
      </h3>
      <ul className="flex flex-col gap-2">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/search/${category.slug}`}
              className={`text-sm ${
                activeCategory === category.slug
                  ? "font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategorySidebar;
