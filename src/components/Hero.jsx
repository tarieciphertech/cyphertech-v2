import { motion } from "framer-motion";
import { FaArrowRight, FaChevronDown, FaCode, FaShieldAlt, FaCloud, FaCheck, FaBolt } from "react-icons/fa";
import { profile } from "../data/site";
import HeroSlideshow from "./HeroSlideshow";

const heroSlides = [
  { src: "brand/cypher-security-hero.webp", alt: "Cypher Technologies cybersecurity brand visual", position: "center" },
  { src: "brand/cypher-services-showcase.webp", alt: "Cypher Technologies services showcase", position: "center" },
  { src: "images/brand/africa.webp", alt: "Cypher Technologies connected Africa brand visual", position: "center" },
];

const capabilities = [
  { label: "Software engineering", Icon: FaCode, detail: "Custom systems & applications" },
  { label: "Cybersecurity", Icon: FaShieldAlt, detail: "Secure by design" },
  { label: "Cloud infrastructure", Icon: FaCloud, detail: "Reliable digital foundations" },
];

export default function Hero() {
  return (
    <section id="home" className="hero-stage cypher-hero relative flex min-h-[92vh] items-center overflow-hidden px-5 pb-20 pt-32 sm:min-h-screen">
      <HeroSlideshow slides={heroSlides} />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_76%_42%,rgba(34,211,238,0.2),transparent_30%),linear-gradient(90deg,rgba(3,7,13,0.98)_0%,rgba(3,7,13,0.91)_38%,rgba(3,7,13,0.48)_72%,rgba(3,7,13,0.72)_100%)]" />
      <div className="hero-grid pointer-events-none absolute inset-0 z-[3] opacity-30" />
      <div className="cypher-hero-orb cypher-hero-orb-one" />
      <div className="cypher-hero-orb cypher-hero-orb-two" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-36 bg-gradient-to-t from-[#05070b] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
        <motion.div initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }} className="flex max-w-4xl flex-col">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15, duration: .6 }} className="flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-300" />
            <p className="text-xs font-bold uppercase tracking-[.34em] text-cyan-200 sm:text-sm">{profile.brand} <span className="text-white/40">/</span> Technology & Engineering</p>
          </motion.div>
          <h1 className="mt-7 max-w-5xl text-[clamp(3.2rem,7.6vw,6.8rem)] font-black leading-[.92] tracking-[-.065em] text-white">
            We engineer <span className="gradient-text">what comes next.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-200 sm:text-xl">{profile.positioning}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn btn-primary hero-cta !rounded-none !px-7 !py-4 text-base">Start a Project <FaArrowRight className="text-xs" /></a>
            <a href="#projects" className="btn btn-secondary hero-cta !rounded-none !px-7 !py-4 text-base">Explore Our Work</a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs font-semibold uppercase tracking-[.16em] text-white/55">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> Botswana-based engineering</span>
            <span>Built for real-world operations</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 34, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .28, duration: .9, ease: [0.22, 1, 0.36, 1] }} className="cypher-hero-visual relative mx-auto w-full max-w-[570px]">
          <div className="cypher-hero-visual-glow" />
          <div className="cypher-hero-dashboard">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center border border-cyan-200/30 bg-cyan-300/10 text-cyan-200"><FaBolt /></span>
                <div><p className="text-sm font-bold text-white">Cypher Command</p><p className="mt-0.5 font-mono text-[9px] uppercase tracking-[.2em] text-cyan-100/45">Engineering overview / 2026</p></div>
              </div>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-emerald-200"><i className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Systems online</span>
            </div>
            <div className="grid grid-cols-3 gap-3 p-5">
              {[["01", "BUILD"], ["02", "SECURE"], ["03", "SUPPORT"]].map(([n, label]) => <div key={n} className="border border-white/10 bg-white/[.025] p-3"><span className="font-mono text-[10px] text-cyan-200/65">{n}</span><p className="mt-2 text-[10px] font-bold tracking-[.15em] text-white">{label}</p></div>)}
            </div>
            <div className="px-5 pb-5">
              <div className="mb-3 flex items-center justify-between"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-white/45">Core capabilities</p><span className="font-mono text-[9px] text-cyan-200/55">CY / 01—03</span></div>
              <div className="grid gap-2">
                {capabilities.map(({ label, Icon, detail }, index) => <motion.div key={label} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .75 + index * .14 }} className="flex items-center gap-3 border border-white/[.07] bg-black/20 px-3 py-3"><span className="grid h-9 w-9 place-items-center border border-cyan-200/20 bg-cyan-300/[.07] text-cyan-200"><Icon /></span><span className="min-w-0 flex-1"><span className="block text-xs font-bold text-white">{label}</span><span className="mt-1 block text-[10px] text-white/45">{detail}</span></span><FaCheck className="text-[10px] text-cyan-200/70" /></motion.div>)}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 bg-cyan-300/[.035] px-5 py-3"><span className="font-mono text-[9px] tracking-[.14em] text-white/40">ENGINEERED WITH INTENT</span><span className="font-mono text-[9px] text-cyan-100/65">CY / BW / 2026</span></div>
          </div>
          <motion.div animate={{ y: [0, -9, 0], rotate: [0, .8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="cypher-hero-float-card cypher-hero-float-top"><span className="text-[9px] font-mono uppercase tracking-[.18em] text-cyan-100/55">Digital infrastructure</span><strong>Built to scale.</strong><span className="text-[10px] text-white/45">Secure · Reliable · Connected</span></motion.div>
          <motion.div animate={{ y: [0, 8, 0], rotate: [0, -.8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="cypher-hero-float-card cypher-hero-float-bottom"><span className="grid h-8 w-8 place-items-center border border-emerald-200/25 bg-emerald-300/10 text-emerald-200"><FaCheck /></span><span><strong>From concept to launch</strong><small>One technical partner.</small></span></motion.div>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to introduction" className="hero-scroll-indicator absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[.25em] text-gray-400 sm:flex"><span>Discover Cypher</span><FaChevronDown className="animate-bounce text-cyan-300" /></a>
    </section>
  );
}
