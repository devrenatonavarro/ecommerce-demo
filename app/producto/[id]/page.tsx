"use client"

import { use } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductDetail from "@/components/product-detail"
import { PRODUCTS } from "@/lib/products"

interface PageParams {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: PageParams) {
  const resolvedParams = use(params)
  const product = PRODUCTS.find((p) => p.id === resolvedParams.id)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <p className="text-center text-lg text-muted-foreground">Producto no encontrado</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <ProductDetail product={product} />
      </main>
      <Footer />
    </div>
  )
}
