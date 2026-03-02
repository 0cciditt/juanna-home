"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote: "Los productos de Juanna Home transformaron mi sala en un espacio lleno de vida y calidez. La calidad es increible.",
    author: "Maria Garcia",
    location: "Madrid",
  },
  {
    quote: "Me encanta saber que cada pieza es sostenible. El empaque es hermoso y la atencion al detalle es impresionante.",
    author: "Carolina Ruiz",
    location: "Barcelona",
  },
  {
    quote: "El jarron de terracotta es mi pieza favorita. Se nota que esta hecho con amor y las mejores tecnicas artesanales.",
    author: "Ana Torres",
    location: "Valencia",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent mb-8">
          Lo Que Dicen Nuestras Clientas
        </p>

        <div className="relative min-h-[200px] flex items-center justify-center">
          <button
            onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="absolute left-0 h-10 w-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Anterior testimonio"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="px-12">
            <blockquote className="font-serif text-xl md:text-2xl text-foreground leading-relaxed text-pretty">
              {`"${testimonials[current].quote}"`}
            </blockquote>
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">
                {testimonials[current].author}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {testimonials[current].location}
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
            className="absolute right-0 h-10 w-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-accent" : "w-1.5 bg-border"
              }`}
              aria-label={`Ver testimonio ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
