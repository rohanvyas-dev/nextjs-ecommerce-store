import { CiShop } from "react-icons/ci";
import { Button } from "../ui/button";
import Link from "next/link";

function Logo() {
  return (
    <Button asChild variant="ghost" className="group p-2 hover:bg-transparent">
      <Link href="/" className="flex items-center gap-2">
        <div className="p-2 bg-primary rounded-lg group-hover:scale-110 transition-transform duration-300">
          <CiShop className="w-6 h-6 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          StyleHub
        </span>
      </Link>
    </Button>
  );
}

export default Logo;