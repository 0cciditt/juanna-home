"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBag, Search, Menu, X } from "lucide-react"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm tracking-wide">
        {"Envío gratis en pedidos superiores a $300.000 COP"}
      </div>

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-foreground"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Desktop links left */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="#colecciones" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              Tienda
            </Link>
            <Link href="#colecciones" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              Colecciones
            </Link>
            <Link href="#nosotros" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              Nosotros
            </Link>
          </div>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-serif text-2xl md:text-3xl tracking-tight text-foreground">
              Juanna Home
            </h1>
          </Link>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button aria-label="Buscar" className="text-muted-foreground hover:text-foreground transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button aria-label="Carrito" className="relative text-muted-foreground hover:text-foreground transition-colors">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-background px-6 py-6 flex flex-col gap-4">
            <Link
              href="#colecciones"
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              Tienda
            </Link>
            <Link
              href="#colecciones"
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              Colecciones
            </Link>
            <Link
              href="#nosotros"
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              Nosotros
            </Link>
            <Link
              href="#sostenibilidad"
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              Sostenibilidad
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
