import CategorySidebar from "@/components/category/sidebar-category";
import { Suspense } from "react";

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className="container max-w-7xl mx-auto p-4">
      <div className="flex gap-8">
        <div className="w-[125px] flex-none">
          Categories
          {/* <Suspense fallback={<div className="w-[125px]">Loading...</div>}>
            <CategorySidebar activeCategory={slug} />
          </Suspense> */}
        </div>
        <div className="flex-1">{children}</div>
        <div className="w-[125px] flex-none">Shorting</div>
      </div>
    </div>
  );
}
