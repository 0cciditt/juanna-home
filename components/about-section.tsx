import Image from "next/image"

export function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/bundle.webp"
              alt="Interior de hogar decorado con productos sostenibles de Juanna Home"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
              Nuestra Historia
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-[1.1] text-balance">
              Nace del amor por tu hogar y por el planeta
            </h2>
            <div className="mt-8 flex flex-col gap-6 text-muted-foreground leading-relaxed">
              <p>
                {"Juanna Home nacio de un sueno sencillo: crear espacios que te hagan sentir en casa, sin comprometer el bienestar del planeta. Cada pieza que ofrecemos ha sido cuidadosamente seleccionada por su calidad artesanal y su compromiso con el medio ambiente."}
              </p>
              <p>
                {"Trabajamos con artesanos locales que comparten nuestra pasion por los materiales naturales y las tecnicas tradicionales. El resultado son piezas unicas que cuentan una historia y transforman cualquier rincon de tu hogar."}
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
              <div>
                <p className="font-serif text-3xl md:text-4xl text-foreground">100%</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Sostenible
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-foreground">50+</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Artesanos
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-foreground">0</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Crueldad animal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
