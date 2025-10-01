import ProductsContainer from '@/components/products/ProductsContainer';
import { Suspense } from 'react';
import ProductsLoading from '@/components/products/ProductsLoading';

function ProductsPage({searchParams}:{searchParams:{layout?:string;search?:string;}}) {
  const layout = searchParams.layout || 'grid';
  const search = searchParams.search || '';
  
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<ProductsLoading />}>
        <ProductsContainer layout={layout} search={search} />
      </Suspense>
    </div>
  );
}

export default ProductsPage;