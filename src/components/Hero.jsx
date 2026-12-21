import { motion } from "framer-motion";
import { FaArrowRight, FaChevronDown } from "react-icons/fa";
import { profile } from "../data/site";
import HeroSlideshow from "./HeroSlideshow";

const heroSlides = [
  { src: "brand/cypher-security-hero.webp", alt: "Cypher Technologies cybersecurity brand visual", position: "center" },
  { src: "brand/cypher-services-showcase.webp", alt: "Cypher Technologies services showcase", position: "center" },
  { src: "images/brand/africa.webp", alt: "Cypher Technologies connected Africa brand visual", position: "center" },
];

export default function Hero() {
  return (
    <section id="home" className="hero-stage group relative flex min-h-[92vh] items-center overflow-hidden px-5 pb-20 pt-32 sm:min-h-screen">
      <HeroSlideshow slides={heroSlides} />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_76%_42%,rgba(34,211,238,0.16),transparent_30%),linear-gradient(90deg,rgba(5,2,10,0.98)_0%,rgba(5,2,10,0.88)_38%,rgba(5,2,10,0.42)_72%,rgba(5,2,10,0.68)_100%)]" />
      <div className="hero-grid pointer-events-none absolute inset-0 z-[3] opacity-30" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-36 bg-gradient-to-t from-[#05020a] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-[1.25fr_.75fr]">
        <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="flex max-w-4xl flex-col">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12, duration: 0.55 }} className="flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-300" />
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-200 sm:text-sm">{profile.brand} <span className="text-white/40">/</span> Technology & Engineering</p>
          </motion.div>

          <h1 className="mt-7 max-w-5xl text-[clamp(3.2rem,7.6vw,6.8rem)] font-black leading-[0.92] tracking-[-0.065em] text-white">
            We engineer <span className="gradient-text">what comes next.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-200 sm:text-xl">{profile.positioning}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn btn-primary hero-cta !rounded-none !px-7 !py-4 text-base">Start a Project <FaArrowRight className="text-xs" /></a>
            <a href="#projects" className="btn btn-secondary hero-cta !rounded-none !px-7 !py-4 text-base">Explore Our Work</a>
          </div>
        </motion.div>

        <motion.aside initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="hidden border-l border-cyan-200/25 pl-7 pb-2 lg:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-200/80">Capabilities / 01—06</p>
          <div className="mt-5 grid gap-3 text-sm font-semibold text-gray-200">
            {["Software & business systems", "Web & application engineering", "Cybersecurity & IT support", "Linux, cloud & networking", "Device diagnostics & repairs", "AI integrations & automation"].map((item, i) => (
              <div key={item} className="flex items-center gap-4 border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-cyan-300/70">0{i + 1}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>

      <a href="#about" aria-label="Scroll to introduction" className="hero-scroll-indicator absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gray-400 sm:flex">
        <span>Discover Cypher</span>
        <FaChevronDown className="animate-bounce text-cyan-300" />
      </a>
    </section>
  );
}
