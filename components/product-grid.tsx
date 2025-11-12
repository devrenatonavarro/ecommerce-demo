"use client"

import Link from "next/link"
import ProductCard from "./product-card"
import type { Product } from "@/lib/products"

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No se encontraron productos</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Link key={product.id} href={`/producto/${product.id}`}>
          <ProductCard product={product} />
        </Link>
      ))}
    </div>
  )
}
