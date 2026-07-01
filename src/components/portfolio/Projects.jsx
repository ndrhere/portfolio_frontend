import React from "react";
import { ArrowUpRight, Github } from "lucide-react";

export default function Projects({ profile }) {
  const projects = profile.projects || [];

  return (
    <section
      id="work"
      data-testid="projects-section"
      className="relative py-24 md:py-40 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="label-overline mb-6 flex items-center gap-3">
              <span className="font-mono">03 / Selected work</span>
              <span className="inline-block w-12 h-px bg-white/30" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white">
              Things I've
              <br />
              shipped
              <span className="text-[#FF3333]">.</span>
            </h2>
          </div>

          <p className="md:text-right text-white/60 max-w-md">
            A small selection of products and tools. Each shipped end-to-end —
            from spec to production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.map((p, idx) => (
            <article
              key={p.id}
              data-testid={`project-card-${p.id}`}
              className={`project-card relative group bg-[#121212] border border-white/10 overflow-hidden ${
                idx % 3 === 0 ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <div className="relative h-72 md:h-96 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="project-image w-full h-full object-cover"
                  loading="lazy"
                />

                <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.25em] uppercase bg-black/70 backdrop-blur px-2 py-1 text-white">
                  {p.year}
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  {p.code_url && (
                    <a
                      href={p.code_url}
                      target="_blank"
                      rel="noreferrer"
                      data-testid={`project-${p.id}-code`}
                      aria-label="View source"
                      className="w-9 h-9 bg-black/70 backdrop-blur flex items-center justify-center text-white hover:bg-[#FF3333] transition-colors"
                    >
                      <Github size={15} />
                    </a>
                  )}

                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noreferrer"
                      data-testid={`project-${p.id}-live`}
                      aria-label="View live"
                      className="w-9 h-9 bg-black/70 backdrop-blur flex items-center justify-center text-white hover:bg-[#FF3333] transition-colors"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-display text-2xl md:text-3xl text-white">
                    {p.title}
                  </h3>
                </div>

                <p className="text-white/65 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[11px] px-2.5 py-1 border border-white/15 text-white/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}