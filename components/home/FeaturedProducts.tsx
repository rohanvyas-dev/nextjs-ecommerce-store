import { fetchFeaturedProducts } from "@/utils/actions"
import EmptyList from "../global/EmptyList";
import SectionTitle from "../global/SectionTitile";
import ProductsGrid from "../products/ProductsGrid";

async function FeaturedProducts() {
  const products = await fetchFeaturedProducts();
  if(products.length === 0) return <EmptyList />
  return (
    <section className="pt-16 lg:pt-24">
      <div className="text-center mb-12">
        <SectionTitle text='featured products' />
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Discover our handpicked selection of premium products
        </p>
      </div>
      <ProductsGrid products={products} />
    </section>
  )
}

export default FeaturedProducts