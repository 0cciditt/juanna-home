import Image from "next/image"

const collections = [
  {
    title: "Ambientadores",
    description: "Fragancias naturales para tu hogar",
    image: "/images/ambientador-sea-air.jpg",
    count: "4 productos",
  },
  {
    title: "Jabones Liquidos",
    description: "Cuidado artesanal para tus manos",
    image: "/images/products-soaps.png",
    count: "3 productos",
  },
  {
    title: "Ambientador Sweet Verbena",
    description: "Nuestro aroma mas popular",
    image: "/images/ambientador-sweet-verbena.jpg",
    count: "Destacado",
  },
]

export function CollectionsSection() {
  return (
    <section id="colecciones" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
            Colecciones
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground text-balance">
            {"Disena tu hogar con proposito"}
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {"Cada coleccion esta inspirada en la naturaleza y creada con materiales sostenibles que cuidan de tu hogar y del planeta."}
          </p>
        </div>

        {/* Collection grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <a
              key={collection.title}
              href="#"
              className="group relative overflow-hidden bg-card"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  {collection.count}
                </p>
                <h3 className="font-serif text-xl text-foreground">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {collection.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
