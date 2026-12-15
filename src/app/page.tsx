import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SectionRail from "@/components/ui/SectionRail";
import WorldBackdrop from "@/components/three/WorldLoader";

export default function Home() {
  return (
    <>
      <WorldBackdrop />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <SectionRail />
      <main id="main" className="relative z-10">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}