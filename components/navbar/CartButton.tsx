import Link from "next/link";
import { Button } from "../ui/button";
import { LuShoppingCart } from "react-icons/lu";

async function CartButton() {
  const numItemsInCart = 9;
  return (
    <Button
      asChild
      variant="outline"
      size="icon"
      className="relative flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md border-2"
    >
      <Link href="/cart" className="relative">
        <LuShoppingCart className="w-5 h-5" />
        <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold border-2 border-background shadow-sm">
          {numItemsInCart > 9 ? "9+" : numItemsInCart}
        </span>
      </Link>
    </Button>
  );
}

export default CartButton;