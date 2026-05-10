import { useMemo, useState } from "react";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, PRODUCTS, buildWhatsAppLink } from "@/lib/products";

export default function Catalog() {
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === active),
    [active],
  );

  return (
    <section
      id="catalogo"
      data-testid="catalog-section"
      className="bg-[#0a0a0a] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Catálogo
            </p>
            <h2
              data-testid="catalog-title"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight"
            >
              Equipa tu <span className="text-yellow-400">box</span>.
            </h2>
            <p className="mt-3 text-zinc-400 max-w-xl text-sm md:text-base">
              Selección profesional probada por atletas y gimnasios. Atendemos
              ventas al por mayor y menor.
            </p>
          </div>

          {/* Filters */}
          <div
            data-testid="catalog-filters"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                data-testid={`filter-${c.id}`}
                onClick={() => setActive(c.id)}
                className={`px-4 h-9 text-xs tracking-wider uppercase border transition-colors ${
                  active === c.id
                    ? "bg-yellow-400 border-yellow-400 text-black font-semibold"
                    : "bg-transparent border-zinc-700 text-zinc-300 hover:border-yellow-400 hover:text-yellow-400"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          data-testid="catalog-bottom-cta"
          className="mt-16 border border-zinc-800 bg-zinc-950 p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-white tracking-tight">
              ¿No encuentras lo que buscas?
            </h3>
            <p className="text-zinc-400 mt-2 text-sm md:text-base">
              Tenemos más productos en tienda. Escríbenos y te enviamos el
              catálogo completo al instante.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hola GOFIT, quisiera recibir el catálogo completo con precios.",
            )}
            target="_blank"
            rel="noreferrer"
            data-testid="catalog-bottom-cta-button"
          >
            <Button className="h-12 px-7 rounded-none bg-yellow-400 hover:bg-yellow-300 text-black font-semibold gap-2 uppercase tracking-wider text-sm">
              <MessageCircle className="w-4 h-4" />
              Pedir catálogo
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const wa = buildWhatsAppLink(
    `Hola GOFIT, estoy interesado en el producto: ${product.name}. ¿Me puedes enviar precio y disponibilidad?`,
  );

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group relative border border-zinc-800 bg-zinc-950 hover:border-yellow-400/60 transition-colors flex flex-col"
    >
      <div className="product-image-wrap relative aspect-square bg-zinc-900">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {product.tag && (
          <span
            data-testid={`product-tag-${product.id}`}
            className="absolute top-3 left-3 bg-yellow-400 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-1"
          >
            {product.tag}
          </span>
        )}
        <span className="absolute top-3 right-3 text-zinc-500 group-hover:text-yellow-400 transition-colors">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-500">
          {CATEGORIES.find((c) => c.id === product.category)?.label}
        </p>
        <h3
          data-testid={`product-name-${product.id}`}
          className="font-display text-2xl text-white mt-1 tracking-tight"
        >
          {product.name}
        </h3>
        <p
          data-testid={`product-description-${product.id}`}
          className="text-sm text-zinc-400 mt-2 flex-1"
        >
          {product.description}
        </p>

        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          data-testid={`buy-whatsapp-button-${product.id}`}
          className="mt-5"
        >
          <Button className="w-full h-11 rounded-none bg-yellow-400 hover:bg-yellow-300 text-black font-semibold gap-2 uppercase tracking-wider text-xs">
            <MessageCircle className="w-4 h-4" />
            Comprar por WhatsApp
          </Button>
        </a>
      </div>
    </article>
  );
}
