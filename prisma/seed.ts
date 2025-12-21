import { Product } from "@/app/generated/prisma";
import { prisma } from "@/lib/prisma";

async function main() {
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  const electronics = await prisma.category.create({
    data: {
      name: "Electronics",
      slug: "electronics",
    },
  });

  const clothing = await prisma.category.create({
    data: {
      name: "Clothing",
      slug: "clothing",
    },
  });

  const home = await prisma.category.create({
    data: {
      name: "Home",
      slug: "home",
    },
  });

  const products: Product[] = [
    {
      id: "1",
      name: "Smartphone",
      description: "Latest model smartphone with advanced features",
      price: 699.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "smartphone",
      categoryId: electronics.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 0,
    },
    {
      id: "2",
      name: "Laptop",
      description: "High-performance laptop for work and gaming",
      price: 1299.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "laptop",
      categoryId: electronics.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 7,
    },
    {
      id: "3",
      name: "Jeans",
      description: "Comfortable and stylish denim jeans",
      price: 49.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "jeans",
      categoryId: clothing.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 10,
    },
    {
      id: "4",
      name: "T-Shirt",
      description: "Casual cotton t-shirt available in various colors",
      price: 19.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "t-shirt",
      categoryId: clothing.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 4,
    },
    {
      id: "5",
      name: "Sofa",
      description: "Modern sofa with comfortable seating",
      price: 899.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "sofa",
      categoryId: home.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 10,
    },
    {
      id: "6",
      name: "Dining Table",
      description: "Elegant dining table made of solid wood",
      price: 499.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "dining-table",
      categoryId: home.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 15,
    },
    {
      id: "7",
      name: "Wireless Headphones",
      description:
        "Noise-cancelling wireless headphones with long battery life",
      price: 199.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "wireless-headphones",
      categoryId: electronics.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 20,
    },
    {
      id: "8",
      name: "Coffee Table",
      description: "Stylish wooden coffee table to complete your living room",
      price: 149.99,
      imageUrl:
        "https://cdn.dribbble.com/userupload/46007657/file/51fd98b020db208eaa003e07021c4e49.png?resize=1024x768&vertical=center",
      slug: "coffee-table",
      categoryId: home.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: 12,
    },
  ];

  // Loop through the products and create each one in the database
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log("Database has been seeded successfully.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
