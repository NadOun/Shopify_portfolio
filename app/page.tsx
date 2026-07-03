import CommerceCanvas from "@/components/canvas/CommerceCanvas";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import Apps from "@/components/sections/Apps";
import Headless from "@/components/sections/Headless";
import Achievements from "@/components/sections/Achievements";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";

/**
 * Home — the single-page portfolio. The signature NeuralCanvas is fixed behind
 * everything; sections stack above it and reveal on scroll.
 */
export default function Home() {
  return (
    <>
      {/* Signature full-screen interactive animation (fixed, behind content) */}
      <CommerceCanvas />

      {/* Subtle vignette to keep text legible over the canvas */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-[9]"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 40%, rgba(5,6,10,0.55) 100%)",
        }}
      />

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Expertise />
        <Achievements />
        <Projects />
        <Apps />
        <Headless />
        <Testimonials />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
