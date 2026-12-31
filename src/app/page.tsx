import Loader from "@/components/ui/Loader";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Results from "@/components/sections/Results";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Resumes from "@/components/sections/Resumes";
import Certifications from "@/components/sections/Certifications";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Results />
      <Marquee />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Skills />
      <Resumes />
      <Certifications />
      <Education />
      <Contact />
    </>
  );
}
