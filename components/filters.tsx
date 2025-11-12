"use client"

import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"

interface FiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  selectedSize: string | null
  onSizeChange: (size: string | null) => void
  selectedColor: string | null
  onColorChange: (color: string | null) => void
}

const CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "hombres", label: "Hombres" },
  { id: "mujeres", label: "Mujeres" },
  { id: "accesorios", label: "Accesorios" },
]

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"]
const COLORS = ["Negro", "Blanco", "Azul", "Rojo", "Gris", "Verde"]

export default function Filters({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  selectedSize,
  onSizeChange,
  selectedColor,
  onColorChange,
}: FiltersProps) {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Categoría</h3>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <label key={category.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={selectedCategory === category.id}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-4 h-4"
              />
              <span className="text-sm">{category.label}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Price Range */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Precio</h3>
        <div className="space-y-4">
          <Slider
            min={0}
            max={500}
            step={10}
            value={priceRange}
            onValueChange={(value) => onPriceChange([value[0], value[1]])}
          />
          <div className="flex justify-between text-sm">
            <span>€{priceRange[0]}</span>
            <span>€{priceRange[1]}</span>
          </div>
        </div>
      </Card>

      {/* Sizes */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Talla</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="size"
              checked={selectedSize === null}
              onChange={() => onSizeChange(null)}
              className="w-4 h-4"
            />
            <span className="text-sm">Todas</span>
          </label>
          {SIZES.map((size) => (
            <label key={size} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="size"
                value={size}
                checked={selectedSize === size}
                onChange={(e) => onSizeChange(e.target.value)}
                className="w-4 h-4"
              />
              <span className="text-sm">{size}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Colors */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Color</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="color"
              checked={selectedColor === null}
              onChange={() => onColorChange(null)}
              className="w-4 h-4"
            />
            <span className="text-sm">Todos</span>
          </label>
          {COLORS.map((color) => (
            <label key={color} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="color"
                value={color}
                checked={selectedColor === color}
                onChange={(e) => onColorChange(e.target.value)}
                className="w-4 h-4"
              />
              <span className="text-sm">{color}</span>
            </label>
          ))}
        </div>
      </Card>
    </div>
  )
}
