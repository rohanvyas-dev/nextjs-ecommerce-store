// ProductsList.tsx
import { formatCUrrency } from '@/utils/format';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@prisma/client';
import Image from 'next/image';
import FavouriteToggleForm from './FavouriteToggleForm';
import { Badge } from '@/components/ui/badge';

function ProductsList({ products }: { products: Product[] }) {
  return (
    <div className='space-y-4'>
      {products.map((product) => {
        const { name, price, image, company, description } = product;
        const dollarsAmount = formatCUrrency(price);
        const productId = product.id;
        const isFavourite = Math.random() > 0.7; // Mock data
        const isNew = Math.random() > 0.5; // Mock data

        return (
          <article key={productId} className='group'>
            <Link href={`/products/${productId}`}>
              <Card className='transform hover:shadow-lg transition-all duration-300 border hover:border-primary/20 hover:scale-[1.01]'>
                <CardContent className='p-6'>
                  <div className='flex flex-col md:flex-row gap-6 items-start'>
                    {/* Image */}
                    <div className='relative h-48 w-full md:w-48 md:h-32 rounded-lg overflow-hidden bg-muted/30 flex-shrink-0'>
                      <Image
                        src={image}
                        alt={name}
                        fill
                        sizes='(max-width: 768px) 100vw, 192px'
                        className='object-cover transform group-hover:scale-105 transition-transform duration-500'
                      />
                      {isNew && (
                        <Badge variant="secondary" className="absolute top-2 left-2 bg-green-500 text-white border-0 text-xs">
                          New
                        </Badge>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className='flex-1 min-w-0 space-y-3'>
                      <div>
                        <h2 className='text-xl font-semibold capitalize line-clamp-1 group-hover:text-primary transition-colors duration-300'>
                          {name}
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {company}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            In Stock
                          </div>
                        </div>
                      </div>
                      <p className='text-muted-foreground text-sm line-clamp-2'>
                        {description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className='text-2xl font-bold text-primary'>
                            {dollarsAmount}
                          </p>
                          <p className="text-xs text-muted-foreground">Free shipping • Ships in 24h</p>
                        </div>
                      </div>
                    </div>

                    {/* Price & Actions */}
                    <div className='flex flex-col items-end gap-4 flex-shrink-0'>
                      <div className="text-right">
                        <p className='text-2xl font-bold text-primary'>
                          {dollarsAmount}
                        </p>
                        <p className="text-xs text-muted-foreground">Free shipping</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <FavouriteToggleForm productId={productId} isFavourite={isFavourite} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export default ProductsList;