import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SnapScroll } from "@/components/layout/SnapScroll";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { Contours } from "@/components/ui/Contours";

export default function Home() {
  return (
    <>
      {/* fundo fixo: brilho do mar + grade de carta + curvas batimétricas */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="sea-glow absolute inset-0" />
        <div className="chart-grid absolute inset-0 opacity-60" />
        <Contours className="absolute -right-[10%] top-0 w-[90%] max-w-[1100px] text-accent opacity-[0.12]" />
      </div>

      <JsonLd />
      <SnapScroll />
      <Header />
      <div className="flex-1 overflow-x-clip">
        <main className="mx-auto w-full max-w-5xl px-6">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
      <Footer />
    </>
  );
}
