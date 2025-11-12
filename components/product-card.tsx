"use client"

import type React from "react"
import type { Product } from "@/lib/products"
import { Heart, ShoppingCart } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showQuickAdd, setShowQuickAdd] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const { addItem } = useCart()

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!selectedSize || !selectedColor) {
      setShowQuickAdd(true)
      return
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      size: selectedSize,
      color: selectedColor,
    })

    setShowQuickAdd(false)
    setSelectedSize(null)
    setSelectedColor(null)
  }

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
      {/* Image Container */}
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:shadow-lg transition z-10"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-bold text-primary">€{product.price}</span>
          {product.rating && <div className="flex gap-1">{"⭐".repeat(product.rating)}</div>}
        </div>

        {showQuickAdd && (
          <div className="space-y-2 border-t pt-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-xs">
                <label className="font-semibold">Color:</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {product.colors.slice(0, 2).map((color) => (
                    <button
                      key={color}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedColor(color)
                      }}
                      className={`px-2 py-1 rounded text-xs border ${
                        selectedColor === color ? "border-primary bg-primary text-primary-foreground" : "border-border"
                      }`}
                    >
                      {color.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-xs">
                <label className="font-semibold">Talla:</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {product.sizes.slice(0, 2).map((size) => (
                    <button
                      key={size}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedSize(size)
                      }}
                      className={`px-2 py-1 rounded text-xs border ${
                        selectedSize === size ? "border-primary bg-primary text-primary-foreground" : "border-border"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={handleQuickAdd}
              disabled={!selectedSize || !selectedColor}
              className="w-full px-2 py-1.5 bg-primary text-primary-foreground text-xs rounded hover:bg-primary/90 disabled:opacity-50 flex items-center justify-center gap-1"
            >
              <ShoppingCart className="w-3 h-3" />
              Agregar
            </button>
          </div>
        )}

        {!showQuickAdd && (
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setShowQuickAdd(true)
            }}
            className="w-full px-3 py-2 bg-muted text-foreground rounded hover:bg-muted/80 transition text-sm font-medium flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Agregar rápido
          </button>
        )}
      </div>
    </div>
  )
}
