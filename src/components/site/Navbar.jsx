import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/products";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#catalogo", label: "Catálogo" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#ubicacion", label: "Ubicación" },
  ];

  const wa = buildWhatsAppLink(
    "Hola GOFIT, quisiera más información sobre sus productos.",
  );

  return (
    <header
      data-testid="navbar-container"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/85 backdrop-blur-xl border-b border-zinc-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          data-testid="navbar-logo"
          className="flex items-center gap-2"
        >
          <span className="font-display text-2xl md:text-3xl font-bold tracking-tight">
            <span className="text-yellow-400">GO</span>
            <span className="text-white">FIT</span>
          </span>
          <span className="hidden md:inline text-[10px] tracking-[0.3em] text-zinc-500 border-l border-zinc-700 pl-2 ml-1">
            TRUJILLO
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`navbar-link-${l.label.toLowerCase()}`}
              className="text-sm font-medium text-zinc-300 hover:text-yellow-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            data-testid="navbar-whatsapp-button"
          >
            <Button className="hidden sm:inline-flex bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-none h-10 px-5 gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </a>
          <button
            data-testid="navbar-mobile-toggle"
            className="md:hidden text-white p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="navbar-mobile-menu"
          className="md:hidden bg-black border-t border-zinc-800"
        >
          <div className="px-4 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`navbar-mobile-link-${l.label.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-zinc-200 hover:text-yellow-400"
              >
                {l.label}
              </a>
            ))}
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              data-testid="navbar-mobile-whatsapp-button"
            >
              <Button className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-none h-11">
                <MessageCircle className="w-4 h-4 mr-2" />
                Comprar por WhatsApp
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
