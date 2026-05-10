import { useEffect, useState } from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Catalog from "@/components/site/Catalog";
import About from "@/components/site/About";
import Location from "@/components/site/Location";
import Footer from "@/components/site/Footer";
import StickyWhatsApp from "@/components/site/StickyWhatsApp";

export default function Landing() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    document.title = "GOFIT — Equipamiento de Alto Rendimiento | Trujillo";
  }, []);

  return (
    <div
      className="min-h-screen bg-[#0a0a0a] text-white antialiased"
      data-testid="landing-root"
    >
      <Navbar />
      <main className={mounted ? "reveal" : ""}>
        <Hero />
        <Marquee />
        <Catalog />
        <About />
        <Location />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
