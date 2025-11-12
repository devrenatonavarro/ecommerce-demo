"use client"

import { useState, useMemo } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ProductGrid from "@/components/product-grid"
import Filters from "@/components/filters"
import Footer from "@/components/footer"
import { PRODUCTS } from "@/lib/products"

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const categoryMatch = selectedCategory === "todos" || product.category === selectedCategory
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
      const sizeMatch = !selectedSize || product.sizes.includes(selectedSize)
      const colorMatch = !selectedColor || product.colors.includes(selectedColor)

      return categoryMatch && priceMatch && sizeMatch && colorMatch
    })
  }, [selectedCategory, priceRange, selectedSize, selectedColor])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Filtros */}
          <aside className="md:col-span-1">
            <Filters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              selectedSize={selectedSize}
              onSizeChange={setSelectedSize}
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
            />
          </aside>

          {/* Grid de productos */}
          <section className="md:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">{filteredProducts.length} Productos</h2>
            </div>
            <ProductGrid products={filteredProducts} />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
