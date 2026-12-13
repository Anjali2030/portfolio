import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import CurrentRole from "@/components/CurrentRole";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CurrentRole />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
