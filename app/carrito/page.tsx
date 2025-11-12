"use client"

import Link from "next/link"
import { Trash2, ArrowLeft } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart()

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-8">Carrito de Compras</h1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">Tu carrito está vacío</p>
            <Link href="/">
              <Button>Continuar comprando</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="bg-card border border-border rounded-lg p-4 flex gap-4"
                  >
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Talla: {item.size} | Color: {item.color}
                      </p>
                      <p className="text-primary font-bold mt-2">€{item.price}</p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(`${item.id}-${item.size}-${item.color}`, Math.max(1, item.quantity - 1))
                          }
                          className="px-2 py-1 border border-border rounded hover:bg-muted"
                        >
                          −
                        </button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(`${item.id}-${item.size}-${item.color}`, item.quantity + 1)}
                          className="px-2 py-1 border border-border rounded hover:bg-muted"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(`${item.id}-${item.size}-${item.color}`)}
                        className="text-destructive hover:opacity-70 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card border border-border rounded-lg p-6 h-fit">
              <h2 className="text-xl font-bold text-foreground mb-6">Resumen</h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-foreground">
                  <span>Subtotal</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Impuestos (10%)</span>
                  <span>€{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xl font-bold text-primary mb-6">
                <span>Total</span>
                <span>€{total.toFixed(2)}</span>
              </div>

              <Button className="w-full mb-3 bg-primary hover:bg-primary/90">Proceder al Pago</Button>

              <button
                onClick={clearCart}
                className="w-full px-4 py-2 border border-border rounded text-foreground hover:bg-muted transition"
              >
                Vaciar Carrito
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
