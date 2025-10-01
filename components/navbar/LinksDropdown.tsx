import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { LuAlignLeft } from "react-icons/lu";
import { Button } from "../ui/button";
import { links } from "@/utils/links";

function LinksDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className="flex gap-2 w-12 h-10 transition-all duration-300 hover:scale-105 hover:shadow-md border-2"
        >
          <LuAlignLeft className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="w-48 border-2 shadow-lg backdrop-blur-sm bg-background/95" 
        align="start" 
        sideOffset={10}
      >
        {links.map((link) => (
          <DropdownMenuItem key={link.href} className="group">
            <Link 
              href={link.href} 
              className="capitalize w-full py-1.5 transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary"
            >
              {link.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default LinksDropdown;