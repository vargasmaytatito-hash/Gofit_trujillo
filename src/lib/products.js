// Catálogo de productos — gofit Trujillo
// Imágenes generadas y referencias del store real.
export const PHONE = "51953253284";

export const buildWhatsAppLink = (message) => {
  const base = `https://wa.me/${PHONE}`;
  const text = encodeURIComponent(message);
  return `${base}?text=${text}`;
};

export const CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "pesas", label: "Pesas y Discos" },
  { id: "boxeo", label: "Boxeo" },
  { id: "fuerza", label: "Fuerza" },
  { id: "accesorios", label: "Accesorios" },
];

export const PRODUCTS = [
  {
    id: "p01",
    name: "Discos Olímpicos",
    category: "pesas",
    tag: "Más vendido",
    description:
      "Discos de hierro con anillo metálico. Disponibles desde 1.25 kg hasta 25 kg.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/19fa8417-2e1e-4b1f-a020-1bc30c037462/images/92d0100f30901bc3a067d113f87c3da1b72a2501379f8a2cb72b82329711cbfb.png",
  },
  {
    id: "p02",
    name: "Sacos de Boxeo Pro",
    category: "boxeo",
    tag: "Pro",
    description:
      "Sacos rellenos de alta densidad para entrenamiento de impacto y resistencia.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/19fa8417-2e1e-4b1f-a020-1bc30c037462/images/c31d64b09c08ae4efee1a2e4a9865d38a1996886c28a0d3280dc4d1398cd5d83.png",
  },
  {
    id: "p03",
    name: "Guantes de Boxeo",
    category: "boxeo",
    tag: "Nuevo",
    description:
      "Guantes de cuero sintético con doble velcro y espuma multicapa.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/19fa8417-2e1e-4b1f-a020-1bc30c037462/images/3a9f2e89407b0860a1705364946f4183dd2c63d1d924ec37f73d3eeda4a46355.png",
  },
  {
    id: "p04",
    name: "Racks y Bancas",
    category: "fuerza",
    tag: "Premium",
    description:
      "Racks de potencia, jaulas multifunción y bancas reclinables de uso comercial.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/19fa8417-2e1e-4b1f-a020-1bc30c037462/images/68f42d8a2d326642809616e95ee30a6dbdb30d913ea976d17f28cd7a215f861b.png",
  },
  {
    id: "p05",
    name: "Mancuernas Hexagonales",
    category: "pesas",
    description:
      "Mancuernas de hierro fundido con recubrimiento de goma. Pares desde 2 kg a 30 kg.",
    image:
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p06",
    name: "Barras Olímpicas",
    category: "fuerza",
    description:
      "Barras de 20 kg, 220 cm, agarre estriado, soporte de hasta 300 kg.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p07",
    name: "Kettlebells",
    category: "pesas",
    description:
      "Pesas rusas de hierro recubierto. Desde 4 kg hasta 32 kg para CrossFit y HIIT.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p08",
    name: "Bandas de Resistencia",
    category: "accesorios",
    description:
      "Bandas elásticas multinivel para movilidad, asistencia de dominadas y rehabilitación.",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p09",
    name: "Cuerdas y Soga de Saltar",
    category: "accesorios",
    description:
      "Battle ropes de 9m–15m y sogas de salto con rodamiento de acero.",
    image:
      "https://images.unsplash.com/photo-1591291621164-2c6367723315?w=1200&q=80&auto=format&fit=crop",
  },
];
