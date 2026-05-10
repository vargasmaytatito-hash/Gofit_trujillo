import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/products";

const SCHEDULE = [
  { day: "Lunes", hours: "10:30 a.m. – 7:00 p.m." },
  { day: "Martes", hours: "10:30 a.m. – 7:00 p.m." },
  { day: "Miércoles", hours: "10:30 a.m. – 7:00 p.m." },
  { day: "Jueves", hours: "10:30 a.m. – 7:00 p.m." },
  { day: "Viernes", hours: "10:30 a.m. – 7:00 p.m." },
  { day: "Sábado", hours: "10:30 a.m. – 5:00 p.m." },
  { day: "Domingo", hours: "Cerrado", closed: true },
];

const ADDRESS = "Cavero Y Muñoz 689, Víctor Larco Herrera 13001, Trujillo";

export default function Location() {
  const wa = buildWhatsAppLink(
    "Hola GOFIT, quiero confirmar disponibilidad antes de visitarlos en tienda.",
  );
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    "Cavero y Muñoz 689, Víctor Larco Herrera, Trujillo",
  )}&output=embed`;
  const mapDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    ADDRESS,
  )}`;

  return (
    <section
      id="ubicacion"
      data-testid="location-section"
      className="bg-[#0a0a0a] py-20 md:py-28 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-14 max-w-2xl">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            Ubicación
          </p>
          <h2
            data-testid="location-title"
            className="font-display text-4xl md:text-5xl text-white tracking-tight"
          >
            Visítanos en Trujillo.
          </h2>
          <p className="mt-3 text-zinc-400 text-sm md:text-base">
            Estamos en Víctor Larco Herrera. Pasa por la tienda, prueba el
            equipo y llévate lo tuyo el mismo día.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Info column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <InfoCard
              testid="location-address"
              icon={<MapPin className="w-5 h-5" />}
              title="Dirección"
              body={ADDRESS}
              actionLabel="Cómo llegar"
              actionHref={mapDirections}
            />
            <InfoCard
              testid="location-phone"
              icon={<Phone className="w-5 h-5" />}
              title="Teléfono"
              body="953 253 284"
              actionLabel="Llamar"
              actionHref="tel:+51953253284"
            />
            <InfoCard
              testid="location-schedule"
              icon={<Clock className="w-5 h-5" />}
              title="Horarios"
              schedule={SCHEDULE}
            />

            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              data-testid="location-whatsapp-cta"
            >
              <Button className="w-full h-12 rounded-none bg-yellow-400 hover:bg-yellow-300 text-black font-semibold gap-2 uppercase tracking-wider text-sm">
                <MessageCircle className="w-4 h-4" />
                Escríbenos por WhatsApp
              </Button>
            </a>
          </div>

          {/* Map */}
          <div
            data-testid="location-map-wrap"
            className="lg:col-span-3 relative border border-zinc-800 min-h-[420px] lg:min-h-[560px] overflow-hidden bg-zinc-900"
          >
            <iframe
              title="Mapa GOFIT Trujillo"
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[40%] contrast-[1.1] brightness-[0.85]"
              data-testid="location-map-iframe"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, body, schedule, actionLabel, actionHref, testid }) {
  return (
    <div
      data-testid={testid}
      className="border border-zinc-800 bg-zinc-950 p-5 md:p-6"
    >
      <div className="flex items-center gap-3 text-yellow-400">
        {icon}
        <h3 className="font-display text-lg tracking-tight uppercase text-white">
          {title}
        </h3>
      </div>
      {body && <p className="mt-3 text-zinc-300 text-sm md:text-base">{body}</p>}
      {schedule && (
        <ul className="mt-4 divide-y divide-zinc-800">
          {schedule.map((s) => (
            <li
              key={s.day}
              className="flex items-center justify-between py-2 text-sm"
            >
              <span className="text-zinc-300">{s.day}</span>
              <span
                className={
                  s.closed ? "text-red-500 font-medium" : "text-zinc-400"
                }
              >
                {s.hours}
              </span>
            </li>
          ))}
        </ul>
      )}
      {actionHref && actionLabel && (
        <a
          href={actionHref}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-yellow-400 hover:text-yellow-300 text-xs tracking-[0.25em] uppercase font-semibold border-b border-yellow-400/40 hover:border-yellow-300 pb-0.5"
        >
          {actionLabel} →
        </a>
      )}
    </div>
  );
}
