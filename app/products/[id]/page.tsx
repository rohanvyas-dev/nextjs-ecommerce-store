// page.tsx
import FavouriteToggleForm from "@/components/products/FavouriteToggleForm"
import AddToCart from "@/components/single-product/AddToCart"
import BreadCrumbs from "@/components/single-product/BreadCrumbs"
import ProductRating from "@/components/single-product/ProductRating"
import { fetchSingleProduct } from "@/utils/actions"
import { formatCUrrency } from "@/utils/format"
import Image from "next/image"
import { Truck, Shield, RotateCcw, CreditCard } from "lucide-react"

async function SingleProductPage({params}:{params:{id:string}}) {
    const product = await fetchSingleProduct(params.id);
    const {name, price, image, description, company} = product;
    const formattedPrice = formatCUrrency(price);
    const isFavourite = Math.random() > 0.7;

    const features = [
        { icon: <Truck className="w-5 h-5" />, text: "Free shipping" },
        { icon: <Shield className="w-5 h-5" />, text: "2-year warranty" },
        { icon: <RotateCcw className="w-5 h-5" />, text: "30-day returns" },
        { icon: <CreditCard className="w-5 h-5" />, text: "Secure payment" },
    ];

    return (
        <section className="container mx-auto px-4 py-8">
            {/* Breadcrumbs */}
            <div className="mb-8">
                <BreadCrumbs name={name} />
            </div>

            {/* Product Grid */}
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                {/* Image Section */}
                <div className="space-y-4">
                    <div className="relative h-96 lg:h-[500px] w-full overflow-hidden rounded-xl border bg-muted/30">
                        <Image 
                            src={image} 
                            alt={name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                            priority
                            className="object-cover"
                        />
                        {/* Favorite Button */}
                        <div className="absolute top-4 right-4">
                            <FavouriteToggleForm productId={params.id} isFavourite={isFavourite} />
                        </div>
                        {/* Stock Badge */}
                        <div className="absolute top-4 left-0">
                            <div className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                                In Stock
                            </div>
                        </div>
                    </div>
                    
                    {/* Feature Highlights */}
                    <div className="grid grid-cols-2 gap-3">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2 bg-muted/50 rounded-lg border p-4">
                                <div className="text-primary">
                                    {feature.icon}
                                </div>
                                <span className="text-sm font-medium">{feature.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Details */}
                <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight capitalize">
                                {name}
                            </h1>
                            <div className="flex items-center gap-3">
                                <ProductRating productId={params.id} />
                                <span className="text-muted-foreground text-md mt-1 mb-4">•</span>
                                <span className="text-muted-foreground text-md mt-1 mb-4">50+ reviews</span>
                            </div>
                        </div>
                        
                        {/* Company */}
                        <div className="inline-flex items-center gap-2 bg-muted px-3 py-1 rounded-full border">
                            <span className="text-sm font-medium text-muted-foreground">Brand:</span>
                            <span className="text-sm font-semibold capitalize">{company}</span>
                        </div>
                    </div>

                    {/* Price Section */}
                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg border">
                        <div className="flex items-baseline gap-3">
                            <p className="text-3xl font-bold text-primary">
                                {formattedPrice}
                            </p>
                            <div className="text-3xl text-muted-foreground line-through">
                                <s>{formatCUrrency(price * 1.2)}</s>
                            </div>
                            <div className="bg-red-500 text-white text-sm px-2 py-1 rounded">
                                20% OFF
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Free shipping • 30-day money-back guarantee
                        </p>
                    </div>

                    {/* Description */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold">Description</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {description}
                        </p>
                    </div>

                    {/* Key Features */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold">Key Features</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            {[
                                "Premium quality materials",
                                "Designed for durability",
                                "Eco-friendly packaging",
                                "Easy to maintain and clean"
                            ].map((feature, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Add to Cart Section */}
                    <div className="pt-6 border-t">
                        <AddToCart productId={params.id} />
                    </div>

                    {/* Additional Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 bg-muted/30 rounded">
                            <Truck className="w-4 h-4" />
                            <span>Delivery in 2-3 days</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 bg-muted/30 rounded">
                            <Shield className="w-4 h-4" />
                            <span>24-month warranty</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Details Tabs */}
            <div className="mt-12 border-t pt-8">
                <div className="max-w-4xl mx-auto">
                    <div className="grid gap-6 md:grid-cols-3">
                        {/* Specifications */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold">Specifications</h3>
                            <div className="space-y-3">
                                {[
                                    { label: "Brand", value: company },
                                    { label: "Weight", value: "1.2 kg" },
                                    { label: "Dimensions", value: "15 x 10 x 5 cm" },
                                    { label: "Material", value: "Premium Materials" }
                                ].map((spec, index) => (
                                    <div key={index} className="flex justify-between py-2 border-b">
                                        <span className="text-muted-foreground text-sm">{spec.label}</span>
                                        <span className="font-medium text-sm capitalize">{spec.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold">Shipping & Returns</h3>
                            <div className="space-y-3 text-sm text-muted-foreground">
                                <p>Free standard shipping on all orders. Express shipping available.</p>
                                <p>30-day hassle-free returns. We cover return shipping.</p>
                                <p>International shipping to 50+ countries.</p>
                            </div>
                        </div>

                        {/* Support */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold">Need Help?</h3>
                            <div className="space-y-2">
                                <button className="w-full text-left border rounded hover:border-primary transition-colors duration-200 p-2">
                                    <div className="font-medium text-sm">Contact Support</div>
                                    <div className="text-xs text-muted-foreground">24/7 customer service</div>
                                </button>
                                <button className="w-full text-left border rounded hover:border-primary transition-colors duration-200 p-2">
                                    <div className="font-medium text-sm">Product Guides</div>
                                    <div className="text-xs text-muted-foreground">Setup & usage tips</div>
                                </button>
                                <button className="w-full text-left border rounded hover:border-primary transition-colors duration-200 p-2">
                                    <div className="font-medium text-sm">Warranty Info</div>
                                    <div className="text-xs text-muted-foreground">Coverage details</div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SingleProductPage