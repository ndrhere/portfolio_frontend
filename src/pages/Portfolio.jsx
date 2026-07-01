import React from "react";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import { useProfile } from "@/hooks/useProfile";

export default function Portfolio() {
  const { data, isLoading, isError } = useProfile();

  if (isLoading) {
    return (
      <div
        data-testid="portfolio-loading"
        className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-white/60 uppercase">
          Loading_System…
        </span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div
        data-testid="portfolio-error"
        className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-[#FF3333] uppercase">
          Error · Profile unreachable
        </span>
      </div>
    );
  }

  return (
    <div
      data-testid="portfolio-root"
      className="relative bg-[#0a0a0a] text-white"
    >
      <Nav />
      <Hero profile={data} />
      <About profile={data} />
      <Skills profile={data} />
      <Projects profile={data} />
      <Experience profile={data} />
      <Contact profile={data} />
      <Footer profile={data} />
    </div>
  );
}