import { CheckCircle2 } from "lucide-react";

export default function About() {
  const features = [
    "Marcas de uso comercial y semi-profesional",
    "Asesoría personalizada para gimnasios y boxes",
    "Despacho a todo el Perú vía courier",
    "Garantía y respaldo en cada producto",
  ];

  return (
    <section
      id="nosotros"
      data-testid="about-section"
      className="relative bg-black py-20 md:py-28 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden border border-zinc-800">
            <img
              src="https://customer-assets.emergentagent.com/job_gofit-trujillo/artifacts/vdgf6h9s_unnamed%20%281%29.webp"
              alt="Tienda GOFIT — interior con logo amarillo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-yellow-400 text-black p-6 max-w-[260px]">
            <p className="font-display text-3xl tracking-tight leading-none">
              + 200
            </p>
            <p className="text-xs tracking-[0.2em] uppercase mt-1 font-semibold">
              productos en stock
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            Nosotros
          </p>
          <h2
            data-testid="about-title"
            className="font-display text-4xl md:text-5xl text-white tracking-tight"
          >
            Hechos para el <span className="text-yellow-400">trabajo</span>{" "}
            duro.
          </h2>
          <p className="mt-4 text-zinc-400 text-base leading-relaxed">
            En <strong className="text-white">GOFIT Trujillo</strong> reunimos
            todo lo que necesitas para entrenar fuerza, boxeo y acondicionamiento.
            Equipamiento robusto, asesoría real y una comunidad que entiende lo
            que es entrenar de verdad.
          </p>

          <ul className="mt-8 space-y-3">
            {features.map((f) => (
              <li
                key={f}
                data-testid="about-feature-item"
                className="flex items-start gap-3 text-zinc-300 text-sm md:text-base"
              >
                <CheckCircle2 className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
