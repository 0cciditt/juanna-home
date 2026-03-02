"use client"

import { ArrowRight } from "lucide-react"
import { useState } from "react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
          Newsletter
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance">
          {"10% de descuento en tu primera compra"}
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          {"Recibe novedades, inspiracion para tu hogar y ofertas exclusivas directamente en tu correo."}
        </p>

        {submitted ? (
          <div className="mt-8 p-6 border border-accent/30 bg-accent/5">
            <p className="text-foreground font-medium">{"Gracias por suscribirte!"}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {"Revisa tu correo para obtener tu codigo de descuento."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Tu correo electronico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest font-medium hover:bg-primary/90 transition-colors"
            >
              Suscribirse
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
