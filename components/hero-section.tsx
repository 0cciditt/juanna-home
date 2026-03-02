import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Hero image */}
      <div className="relative h-[65vh] min-h-[450px]">
        <Image
          src="/images/hero-image-2.png"
          alt="Productos de fragancias y jabones artesanales de Juanna Home"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl w-full px-6">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-card/80 mb-4">
                Nace del Amor
              </p>
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-card leading-[1.05] text-balance">
                Donde la calidez encuentra el estilo
              </h2>
              <p className="mt-6 text-base md:text-lg text-card/80 leading-relaxed max-w-md">
                {"Descubre nuestra linea de ambientadores y jabones artesanales. Fragancias naturales creadas con amor por tu hogar y por el planeta."}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#colecciones"
                  className="inline-flex items-center justify-center gap-2 bg-card text-card-foreground px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-card/90 transition-colors"
                >
                  Explorar colecciones
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#nosotros"
                  className="inline-flex items-center justify-center gap-2 border border-card/50 text-card px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-card/10 transition-colors"
                >
                  Nuestra historia
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
