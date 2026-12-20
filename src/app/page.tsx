import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { PROJECTS } from "@/data/portfolioData";

export const revalidate = 300;

export default async function Home() {
  // Temporarily cleared while resetting the project showcase
  const projects = PROJECTS;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-zinc-100 focus:text-zinc-950 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <TechStack />
        <Projects projects={projects} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
