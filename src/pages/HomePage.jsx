import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MotionOrchestrator from "../components/MotionOrchestrator";
import CapabilitiesStrip from "../components/CapabilitiesStrip";
import RepairCTA from "../components/RepairCTA";
import About from "../components/About";
import Blog from "../components/Blog";
import Careers from "../components/Careers";
import ServicesShowcase from "../components/ServicesShowcase";
import Solutions from "../components/Solutions";
import Projects from "../components/Projects";
import InsideCypher from "../components/InsideCypher";
import Team from "../components/Team";
import Technologies from "../components/Technologies";
import ServicePromises from "../components/ServicePromises";
import WhyChooseUs from "../components/WhyChooseUs";
import Process from "../components/Process";
import BrandHero from "../components/BrandHero";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05020a] text-white">
      <MotionOrchestrator />
      <Navbar />
      <Hero />
      <CapabilitiesStrip />
      <About />
      <ServicesShowcase />
      <Solutions />
      <Projects />
      <Technologies />
      <WhyChooseUs />
      <Process />
      <RepairCTA />
      <InsideCypher />
      <Team />
      <ServicePromises />
      <Blog />
      <Careers />
      <BrandHero />
      <Contact />
      <Footer />
    </main>
  );
}
