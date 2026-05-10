import { Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="footer-section"
      className="bg-black border-t border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-display text-3xl tracking-tight">
              <span className="text-yellow-400">GO</span>
              <span className="text-white">FIT</span>
            </p>
            <p className="mt-3 text-sm text-zinc-400 max-w-xs">
              Equipamiento de alto rendimiento. Tienda física en Trujillo y
              ventas a todo el Perú por WhatsApp.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 font-semibold mb-4">
              Explorar
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#catalogo"
                  data-testid="footer-link-catalogo"
                  className="text-zinc-300 hover:text-yellow-400"
                >
                  Catálogo
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  data-testid="footer-link-nosotros"
                  className="text-zinc-300 hover:text-yellow-400"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#ubicacion"
                  data-testid="footer-link-ubicacion"
                  className="text-zinc-300 hover:text-yellow-400"
                >
                  Ubicación
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 font-semibold mb-4">
              Contacto
            </p>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                Cavero Y Muñoz 689, Víctor Larco Herrera, Trujillo
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <a
                  href="tel:+51953253284"
                  data-testid="footer-phone"
                  className="hover:text-yellow-400"
                >
                  953 253 284
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <a
                  href="https://www.instagram.com/gofittrujillo"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="footer-instagram"
                  className="hover:text-yellow-400"
                >
                  @gofittrujillo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {year} GOFIT Trujillo. Todos los derechos reservados.</p>
          <p className="tracking-[0.25em] uppercase">
            Train hard · <span className="text-yellow-400">Train smart</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
