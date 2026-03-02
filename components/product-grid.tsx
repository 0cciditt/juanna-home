"use client"

import Image from "next/image"
import { useState } from "react"
import { ShoppingBag } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Ambientador Fresh Pine / 250ml",
    price: "$24.00",
    image: "/images/ambientador-fresh-pine.jpg",
    tag: "Nuevo",
  },
  {
    id: 2,
    name: "Ambientador Sea Air / 250ml",
    price: "$24.00",
    image: "/images/ambientador-sea-air.jpg",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Ambientador Sweet Cotton / 250ml",
    price: "$24.00",
    image: "/images/ambientador-sweet-cotton.jpg",
    tag: null,
  },
  {
    id: 4,
    name: "Jabon Liquido Sweet Verbena / 400ml",
    price: "$18.00",
    image: "/images/jabon-sweet-verbena.jpg",
    tag: "Exclusivo",
  },
  {
    id: 5,
    name: "Black Soap Coco-Verbena / 400ml",
    price: "$22.00",
    image: "/images/jabon-black-soap.jpg",
    tag: null,
  },
  {
    id: 6,
    name: "Jabon Liquido Fresh Wood / 400ml",
    price: "$18.00",
    image: "/images/jabon-fresh-wood.jpg",
    tag: "Nuevo",
  },
]

export function ProductGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
              Destacados
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground text-balance">
              Piezas que enamoran
            </h2>
          </div>
          <a
            href="#"
            className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
          >
            Ver todo
          </a>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card overflow-hidden"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-[11px] uppercase tracking-widest px-3 py-1">
                    {product.tag}
                  </span>
                )}
                {/* Quick add button */}
                <button
                  className={`absolute bottom-4 right-4 bg-primary text-primary-foreground p-3 transition-all duration-300 ${
                    hoveredId === product.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                  aria-label={`Agregar ${product.name} al carrito`}
                >
                  <ShoppingBag className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-medium text-foreground">{product.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
