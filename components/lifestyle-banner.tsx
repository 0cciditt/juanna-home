import Image from "next/image"

export function LifestyleBanner() {
  return (
    <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
      <Image
        src="/images/old-banner.webp"
        alt="Mesa de comedor decorada con productos sostenibles de Juanna Home"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-foreground/40" />
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <div className="max-w-2xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-card/80 mb-4">
            Nueva Temporada
          </p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-card text-balance leading-[1.1]">
            Transforma cada rincon en un refugio
          </h2>
          <a
            href="#colecciones"
            className="inline-flex items-center justify-center mt-8 bg-card text-card-foreground px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-card/90 transition-colors"
          >
            Descubrir
          </a>
        </div>
      </div>
    </section>
  )
}
