import { ArrowDown, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/products";

export default function Hero() {
  const wa = buildWhatsAppLink(
    "Hola GOFIT, quisiera ver el catálogo completo de productos.",
  );

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] flex items-end overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1736851137148-f7a8a04f1c0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwyfHxkYXJrJTIwZ3ltJTIwaW50ZXJpb3IlMjBhdGhsZXRpY3xlbnwwfHx8fDE3NzgzNTE1NDl8MA&ixlib=rb-4.1.0&q=85"
          alt="Equipamiento profesional de gimnasio en GOFIT"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 stripes opacity-40" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 pt-28">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-yellow-400" />
            <span
              data-testid="hero-eyebrow"
              className="text-yellow-400 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase"
            >
              Tienda de Equipamiento · Trujillo
            </span>
          </div>

          <h1
            data-testid="hero-title"
            className="font-display font-bold text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight"
          >
            Equipamiento de
            <br />
            <span className="text-yellow-400">alto rendimiento</span>
            <span className="text-red-500">.</span>
          </h1>

          <p
            data-testid="hero-subtitle"
            className="mt-6 text-zinc-300 text-base sm:text-lg max-w-xl"
          >
            Pesas, sacos de boxeo, racks y accesorios profesionales para tu
            gimnasio o entrenamiento en casa. Atención directa por WhatsApp con
            envíos a todo Perú.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href="#catalogo" data-testid="hero-cta-catalog">
              <Button className="w-full sm:w-auto h-12 px-7 rounded-none bg-yellow-400 hover:bg-yellow-300 text-black font-semibold text-sm tracking-wider uppercase gap-2">
                <ShoppingBag className="w-4 h-4" />
                Ver Catálogo
              </Button>
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              data-testid="hero-cta-whatsapp"
            >
              <Button
                variant="outline"
                className="w-full sm:w-auto h-12 px-7 rounded-none bg-transparent border border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-semibold text-sm tracking-wider uppercase gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Consulta WhatsApp
              </Button>
            </a>
          </div>

          {/* Stats / trust */}
          <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl border-t border-zinc-800 pt-8">
            <Stat label="Productos" value="200+" />
            <Stat label="Marcas" value="15+" />
            <Stat label="Atención" value="L–S" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#catalogo"
        data-testid="hero-scroll-cue"
        className="absolute bottom-6 right-6 hidden md:flex items-center gap-2 text-zinc-400 hover:text-yellow-400 transition-colors text-xs tracking-[0.3em] uppercase"
      >
        Scroll <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div data-testid={`hero-stat-${label.toLowerCase()}`}>
      <p className="font-display text-3xl sm:text-4xl text-white tracking-tight">
        {value}
      </p>
      <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-500 mt-1">
        {label}
      </p>
    </div>
  );
}
