import Link from "next/link";
import Container from "@/components/global/Container";
import { CiShop } from "react-icons/ci";

function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ];

  return (
    <footer className="border-t border-border mt-20">
      <Container>
        <div className="py-8">
          {/* Brand */}
          <div className="flex flex-col items-center gap-4 mb-6">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <CiShop className="w-6 h-6 text-primary" />
              <span>Ecommerce</span>
            </Link>
            <p className="text-muted-foreground text-center max-w-md">
              Your trusted partner for quality products and exceptional service.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {links.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground border-t border-border pt-6">
            <p>&copy; {currentYear} Ecommerce. All rights reserved.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;