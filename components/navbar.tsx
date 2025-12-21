import Link from "next/link";
import { Button } from "./ui/button";
import { Search, ShoppingCart } from "lucide-react";
import { ModeToggle } from "./mode-toogle";
import MobileNav from "./mobile-nav";
import SearchInput from "./search-input";

const categories = [
  { id: 1, name: "Electronics", href: "/search/electronics" },
  { id: 2, name: "Clothing", href: "/search/clothing" },
  { id: 3, name: "Home", href: "/search/home" },
];

const Navbar = () => {
  return (
    <header className="border-b border-dashed">
      <div className="container max-w-7xl mx-auto flex items-center justify-between p-4">
        {/* Left */}
        <div className="flex items-center gap-4">
          {/* Mobile menu */}
          <div className="md:hidden">
            <MobileNav />
          </div>

          {/* Logo */}
          <Link
            className="hidden md:block font-bold text-2xl uppercase"
            href="/"
          >
            Store
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                href={category.href}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Search Input */}
        <div className="block w-full mx-4 md:mx-8">
          <SearchInput />
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/search">
              <Search className="h-4 w-4 text-muted-foreground" />
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </Link>
          </Button>

          <ModeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
