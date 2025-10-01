import { LuLayoutGrid, LuList } from "react-icons/lu";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import ProductsGrid from "./ProductsGrid";
import ProductsList from "./ProductsList";
import { fetchAllProducts } from "@/utils/actions";
import Link from "next/link";

async function ProductsContainer({
  layout,
  search,
}: {
  layout: string;
  search: string;
}) {
  const products = await fetchAllProducts({search});
  const totalProducts = products.length;
  const searchTerm = search ? `&search=${search}` : "";

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-muted/50 to-background rounded-lg p-6 border">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              {search ? `Search Results for "${search}"` : "All Products"}
            </h1>
            <p className="text-muted-foreground">
              {totalProducts} product{totalProducts !== 1 ? "s" : ""} found
              {search && " matching your search"}
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-background border rounded-lg p-1">
            <Button
              variant={layout === "grid" ? "default" : "ghost"}
              size="sm"
              asChild
              className="transition-all duration-300"
            >
              <Link href={`/products?layout=grid${searchTerm}`} className="flex items-center gap-2">
                <LuLayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </Link>
            </Button>
            <Button
              variant={layout === "list" ? "default" : "ghost"}
              size="sm"
              asChild
              className="transition-all duration-300"
            >
              <Link href={`/products?layout=list${searchTerm}`} className="flex items-center gap-2">
                <LuList className="w-4 h-4" />
                <span className="hidden sm:inline">List</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator />

      {/* Products Section */}
      <section>
        {totalProducts === 0 ? (
          <div className="text-center py-16 space-y-4">
            <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <LuLayoutGrid className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">No products found</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              {search 
                ? `We couldn't find any products matching "${search}". Try adjusting your search terms.`
                : "No products are currently available. Please check back later."
              }
            </p>
            {search && (
              <Button asChild className="mt-4">
                <Link href="/products">View All Products</Link>
              </Button>
            )}
          </div>
        ) : layout === "grid" ? (
          <ProductsGrid products={products} />
        ) : (
          <ProductsList products={products} />
        )}
      </section>
    </div>
  );
}

export default ProductsContainer;