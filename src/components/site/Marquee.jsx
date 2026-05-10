export default function Marquee() {
  const items = [
    "Pesas Olímpicas",
    "Sacos de Boxeo",
    "Racks de Potencia",
    "Mancuernas",
    "Guantes",
    "Bandas",
    "Kettlebells",
    "Bancas Profesionales",
    "Cuerdas",
    "Accesorios",
  ];
  const all = [...items, ...items];
  return (
    <section
      data-testid="marquee-section"
      className="border-y border-zinc-800 bg-black overflow-hidden"
    >
      <div className="flex whitespace-nowrap marquee-track py-4 md:py-5">
        {all.map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-6 font-display text-2xl md:text-3xl tracking-tight"
          >
            <span className="text-white">{it}</span>
            <span className="text-yellow-400">★</span>
          </div>
        ))}
      </div>
    </section>
  );
}
