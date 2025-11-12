"use client"

import { useState } from "react"
import { ShoppingCart, Heart, Check } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    setError(null)

    if (!selectedSize) {
      setError("Por favor selecciona una talla")
      return
    }
    if (!selectedColor) {
      setError("Por favor selecciona un color")
      return
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
      color: selectedColor,
    })

    setAddedToCart(true)
    setQuantity(1)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image */}
      <div className="flex items-center justify-center bg-muted rounded-lg overflow-hidden">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
      </div>

      {/* Details */}
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
          <p className="text-muted-foreground text-lg">{product.category}</p>
        </div>

        <div className="text-3xl font-bold text-primary">€{product.price}</div>

        <p className="text-foreground/80 leading-relaxed">{product.description}</p>

        {/* Color Selection */}
        <div>
          <label className="block font-semibold mb-3">Color</label>
          <div className="flex gap-2 flex-wrap">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => {
                  setSelectedColor(color)
                  setError(null)
                }}
                className={`px-4 py-2 rounded border-2 transition ${
                  selectedColor === color
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-foreground hover:border-primary"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <label className="block font-semibold mb-3">Talla</label>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(size)
                  setError(null)
                }}
                className={`px-4 py-2 rounded border-2 transition ${
                  selectedSize === size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-foreground hover:border-primary"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div>
          <label className="block font-semibold mb-3">Cantidad</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-2 border border-border rounded hover:bg-muted transition"
            >
              −
            </button>
            <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-2 border border-border rounded hover:bg-muted transition"
            >
              +
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive text-destructive rounded-lg text-sm">
            {error}
          </div>
        )}

        {addedToCart && (
          <div className="p-3 bg-green-100 border border-green-300 text-green-700 rounded-lg text-sm flex items-center gap-2">
            <Check className="w-4 h-4" />
            Producto agregado al carrito
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90"
          >
            <ShoppingCart className="w-5 h-5" />
            {addedToCart ? "Agregado" : "Agregar al carrito"}
          </Button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="px-6 py-2 border border-border rounded hover:bg-muted transition"
          >
            <Heart className={`w-6 h-6 ${isFavorite ? "fill-red-500 text-red-500" : "text-foreground"}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
