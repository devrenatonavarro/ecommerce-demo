"use client"

import Link from "next/link"
import { ShoppingCart, Menu, X } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { items } = useCart()

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            LOBITO SHOP
          </Link>

          {/* Desktop Navigation */}
          {/* <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Inicio
            </Link>
            <Link href="/" className="text-foreground hover:text-primary transition">
              Catálogo
            </Link>
            <Link href="/" className="text-foreground hover:text-primary transition">
              Contacto
            </Link>
          </nav> */}

          {/* Cart Icon */}
          <Link href="/carrito" className="flex items-center gap-2 relative">
            <ShoppingCart className="w-6 h-6 text-foreground hover:text-primary transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Inicio
            </Link>
            <Link href="/" className="text-foreground hover:text-primary transition">
              Catálogo
            </Link>
            <Link href="/" className="text-foreground hover:text-primary transition">
              Contacto
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
