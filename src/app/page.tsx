import Backdrop from "@/components/backdrop/Backdrop";
import Cursor from "@/components/backdrop/Cursor";
import Navbar from "@/components/nav/Navbar";
import CommandPalette from "@/components/nav/CommandPalette";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Loader from "@/components/ui/Loader";
import Toast from "@/components/ui/Toast";
import Konami from "@/components/ui/Konami";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Certifications from "@/components/sections/Certifications";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Backdrop />
      <Cursor />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Research />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <Toast />
      <Konami />
    </>
  );
}
