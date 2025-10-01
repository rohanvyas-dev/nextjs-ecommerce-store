// ProductsGrid.tsx
import { formatCUrrency } from "@/utils/format";
import { Product } from "@prisma/client";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import FavouriteToggleForm from "./FavouriteToggleForm";
import { Badge } from "../ui/badge";

function ProductsGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {products.map((product) => {
        const { name, price, image, description, company } = product;
        const productId = product.id;
        const dollarsAmount = formatCUrrency(price);
        const isFavourite = Math.random() > 0.7; // Mock data - replace with real logic
        const isNew = Math.random() > 0.5; // Mock data for new badge

        return (
          <article key={productId} className="group relative">
            <Link href={`/products/${productId}`}>
              <Card className="transform group-hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/20 h-full flex flex-col overflow-hidden hover:scale-[1.02]">
                <CardContent className="p-0 flex-1 flex flex-col">
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden bg-muted/30">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {isNew && (
                        <Badge variant="secondary" className="bg-green-500 text-white border-0">
                          New
                        </Badge>
                      )}
                      <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                        {company}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-4 flex-1 flex flex-col">
                    <h2 className="text-lg font-semibold capitalize line-clamp-2 group-hover:text-primary transition-colors duration-300 mb-2">
                      {name}
                    </h2>
                    <p className="text-muted-foreground text-sm line-clamp-2 flex-1 mb-4">
                      {description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t">
                      <div>
                        <p className="text-xl font-bold text-primary">
                          {dollarsAmount}
                        </p>
                        <p className="text-xs text-muted-foreground">Free shipping</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          In Stock
                        </div>
                        <p className="text-xs text-muted-foreground">Ships in 24h</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            {/* Favourite Button */}
            <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <FavouriteToggleForm productId={productId} isFavourite={isFavourite} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default ProductsGrid;