"use client"

import Image from "next/image"
import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const reels = [
  { image: "/images/ambientador-fresh-pine.jpg", caption: "Fresh Pine 250ml" },
  { image: "/images/jabon-sweet-verbena.jpg", caption: "Jabon Sweet Verbena" },
  { image: "/images/ambientador-sea-air.jpg", caption: "Sea Air 250ml" },
  { image: "/images/jabon-black-soap.jpg", caption: "Black Soap Coco-Verbena" },
  { image: "/images/ambientador-sweet-cotton.jpg", caption: "Sweet Cotton 250ml" },
  { image: "/images/jabon-fresh-wood.jpg", caption: "Jabon Fresh Wood" },
  { image: "/images/ambientador-sweet-verbena.jpg", caption: "Sweet Verbena 250ml" },
]

export function InstagramReels() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const amount = 300
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
              @juannahome
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground text-balance">
              {"Siguenos en Instagram"}
            </h2>
          </div>

          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="h-10 w-10 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="h-10 w-10 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable reel strip */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {reels.map((reel, i) => (
          <a
            key={i}
            href="#"
            className="group relative flex-shrink-0 w-64 md:w-72"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={reel.image}
                alt={reel.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors" />
              <p className="absolute bottom-4 left-4 text-sm text-card opacity-0 group-hover:opacity-100 transition-opacity">
                {reel.caption}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
