import React from "react";
import { ArrowDownRight, MapPin } from "lucide-react";

export default function Hero({ profile }) {
  const headline = profile.headline || [
    "BUILDING",
    "RESILIENT",
    "SOFTWARE",
  ];

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col justify-end pt-32 pb-16 overflow-hidden"
    >
      {/* Background geometry */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/7230895/pexels-photo-7230895.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
          filter: "grayscale(100%) contrast(1.2)",
        }}
      />

      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.6) 60%, #0a0a0a 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-9">
            <div
              data-testid="hero-overline"
              className="label-overline mb-8 flex items-center gap-3"
            >
              <span className="inline-block w-8 h-px bg-white/40" />
              <span>{profile.role_overline}</span>
            </div>

            <h1
              data-testid="hero-headline"
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] text-white"
            >
              {headline.map((line, i) => (
                <span
                  key={i}
                  className="block reveal"
                  style={{ animationDelay: `${0.1 + i * 0.08}s` }}
                >
                  {line}
                  {i === headline.length - 1 && (
                    <span className="text-[#FF3333]">.</span>
                  )}
                </span>
              ))}
            </h1>
          </div>

          <div className="md:col-span-3 flex flex-col gap-6 md:items-end">
            <div className="font-mono text-xs text-white/60 flex items-center gap-2">
              <MapPin size={12} className="text-[#FF3333]" />
              <span data-testid="hero-location">{profile.location}</span>
            </div>

            <p className="text-sm md:text-base text-white/70 leading-relaxed md:text-right max-w-xs">
              I'm{" "}
              <span className="text-white font-medium">{profile.name}</span>, a{" "}
              {profile.tagline.toLowerCase()} crafting performant systems and
              precise interfaces.
            </p>

            <a
              href="#contact"
              data-testid="hero-cta"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 bg-[#FF3333] text-white px-6 py-4 font-mono text-xs tracking-[0.2em] uppercase font-bold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Start a project
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>

        {/* bottom row meta */}
        <div className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">
          <Meta label="Available" value="Q1 / 2026" />
          <Meta label="Focus" value="React · Node · Infra" />
          <Meta
            label="Experience"
            value={`${profile.years_experience}+ years`}
          />
          <Meta
            label="Status"
            value={<span className="text-[#FF3333]">● Open to work</span>}
          />
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="label-overline">{label}</span>
      <span className="font-mono text-sm text-white">{value}</span>
    </div>
  );
}