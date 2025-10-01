import Link from "next/link"
import { Button } from "../ui/button"
import HeroCarousel from "./HeroCarousel"

function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center py-8 lg:py-16">
      <div className="space-y-6 text-center lg:text-left">
        <h1 className="max-w-2xl font-bold text-4xl lg:text-6xl tracking-tight bg-gradient-to-br from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
          We are changing the way people shop
        </h1>
        <p className="mt-6 max-w-xl text-lg lg:text-xl leading-8 text-muted-foreground">
          Experience the future of ecommerce with curated products, fast delivery, and exceptional customer service.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
          <Button asChild size="lg" className="text-lg px-8 py-4 h-auto transition-all duration-300 hover:scale-105">
            <Link href="/products">
              Shop Now
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 h-auto transition-all duration-300 hover:scale-105">
            <Link href="/about">
              Learn More
            </Link>
          </Button>
        </div>
      </div>
      <div className="relative">
        <HeroCarousel />
      </div>
    </section>
  )
}

export default Hero