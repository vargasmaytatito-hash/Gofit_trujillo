import { buildWhatsAppLink } from "@/lib/products";

export default function StickyWhatsApp() {
  const href = buildWhatsAppLink(
    "Hola GOFIT, quisiera más información sobre sus productos.",
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-testid="sticky-whatsapp-button"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 group"
    >
      <span className="absolute inset-0 rounded-full pulse-ring" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-yellow-400 hover:bg-yellow-300 transition-colors shadow-lg shadow-black/50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="w-7 h-7 text-black"
          fill="currentColor"
        >
          <path d="M19.05 4.91A10.18 10.18 0 0 0 12 2C6.5 2 2 6.5 2 12c0 1.76.46 3.45 1.34 4.95L2 22l5.18-1.31A9.93 9.93 0 0 0 12 22c5.5 0 10-4.5 10-10 0-2.65-1.04-5.16-2.95-7.09zM12 20a8 8 0 0 1-4.07-1.11l-.29-.17-3.07.78.82-2.99-.19-.31A7.97 7.97 0 0 1 4 12a8 8 0 1 1 8 8zm4.43-5.86c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1-.37-1.91-1.18-.71-.63-1.18-1.41-1.32-1.65-.14-.24-.02-.36.1-.48.1-.1.24-.27.36-.4.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.79-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.13 3.65.58.25 1.03.4 1.39.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
        </svg>
      </span>
    </a>
  );
}
