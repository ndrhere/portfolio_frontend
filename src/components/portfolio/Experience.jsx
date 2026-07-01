import React from "react";

export default function Experience({ profile }) {
  const items = profile.experience || [];

  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 md:py-40 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <div className="label-overline mb-6 flex items-center gap-3">
                <span className="font-mono">04 / Journey</span>
                <span className="inline-block w-12 h-px bg-white/30" />
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white">
                Where I've
                <br />
                worked
                <span className="text-[#FF3333]">.</span>
              </h2>

              <p className="mt-8 text-white/60 max-w-sm">
                Roles building infrastructure, products, and developer tooling
                for teams of 3 to 300.
              </p>
            </div>
          </div>

          <ol className="md:col-span-8 space-y-0">
            {items.map((item, i) => (
              <li
                key={i}
                data-testid={`experience-item-${i}`}
                className={`py-10 ${
                  i !== items.length - 1 ? "border-b border-white/10" : ""
                } group`}
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 mb-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#FF3333] tracking-[0.2em]">
                      0{i + 1}
                    </span>

                    <h3 className="font-display text-2xl md:text-3xl text-white">
                      {item.role}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-white/50 tracking-[0.15em] uppercase">
                    {item.period}
                  </span>
                </div>

                <div className="ml-0 md:ml-9">
                  <div className="text-white/70 font-mono text-sm mb-4">
                    @ {item.company}
                  </div>

                  <p className="text-white/65 leading-relaxed mb-5 max-w-2xl">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 border border-white/15 text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}