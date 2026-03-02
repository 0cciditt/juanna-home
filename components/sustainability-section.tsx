import { Leaf, Recycle, Heart, Truck } from "lucide-react"

const commitments = [
  {
    icon: Leaf,
    title: "Materiales Naturales",
    description: "Todos nuestros productos estan hechos con materiales organicos y biodegradables, libres de quimicos daninos.",
  },
  {
    icon: Recycle,
    title: "Packaging Sostenible",
    description: "Nuestro empaque es 100% reciclable y reutilizable. Decimos no al plastico de un solo uso.",
  },
  {
    icon: Heart,
    title: "Cruelty Free",
    description: "Ninguno de nuestros productos ha sido testeado en animales. Creemos en la belleza sin crueldad.",
  },
  {
    icon: Truck,
    title: "Envio Responsable",
    description: "Compensamos la huella de carbono de cada envio. Tu pedido llega con amor y responsabilidad.",
  },
]

export function SustainabilitySection() {
  return (
    <section id="sostenibilidad" className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60 mb-3">
            Nuestro Compromiso
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary-foreground text-balance">
            Sostenibilidad en cada detalle
          </h2>
          <p className="mt-4 text-primary-foreground/70 leading-relaxed">
            {"Creemos que la belleza del hogar no tiene que costar el bienestar del planeta. Nuestro compromiso es crear productos que inspiren y cuiden."}
          </p>
        </div>

        {/* Commitments grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {commitments.map((item) => (
            <div key={item.title} className="text-center">
              <div className="inline-flex items-center justify-center h-14 w-14 border border-primary-foreground/20 mb-6">
                <item.icon className="h-6 w-6 text-primary-foreground/80" />
              </div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-primary-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-primary-foreground/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
