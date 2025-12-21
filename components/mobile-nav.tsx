"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { ModeToggle } from "./mode-toogle";

const categories = [
  { id: "electronics", name: "Electronics", href: "/category/electronics" },
  { id: "laptops", name: "Laptops", href: "/category/laptops" },
  { id: "accessories", name: "Accessories", href: "/category/accessories" },
];

const MobileNav = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-64">
        <SheetHeader>
          <SheetTitle className="uppercase">Store</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-4 p-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {category.name}
            </Link>
          ))}

          <div className="border-t pt-4">
            <ModeToggle />
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
