import { Suspense } from "react"
import Container from "../global/Container"
import CartButton from "./CartButton"
import DarkMode from "./DarkMode"
import LinksDropdown from "./LinksDropdown"
import Logo from "./Logo"
import NavSearch from "./NavSearch"

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex items-center justify-between py-4 gap-4">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="hidden md:block">
            <NavSearch />
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="md:hidden">
            <Suspense>
            <NavSearch />
            </Suspense>
          </div>
          <CartButton />
          <DarkMode />
          <LinksDropdown />
        </div>
      </Container>
    </nav>
  )
}

export default Navbar