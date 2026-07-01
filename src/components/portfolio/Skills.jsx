import React from "react";

export default function Skills({ profile }) {
  const skills = profile.skills || {};

  const categories = [
    { key: "languages", label: "Languages" },
    { key: "frameworks", label: "Frameworks" },
    { key: "databases", label: "Databases" },
    { key: "tools", label: "Tools & Cloud" },
  ];

  const marqueeWords = [
    "REACT",
    "TYPESCRIPT",
    "NODE",
    "POSTGRES",
    "RUST",
    "DOCKER",
    "AWS",
    "KUBERNETES",
    "REDIS",
    "GO",
    "PYTHON",
    "GRAPHQL",
  ];

  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 md:py-40 border-t border-white/10 overflow-hidden"
    >
      {/* Kinetic marquee background */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center pointer-events-none select-none"
      >
        <div className="marquee-track">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span
              key={i}
              className="font-display text-[8rem] md:text-[14rem] text-outline mx-12 whitespace-nowrap"
            >
              {w}
            </span>
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="label-overline mb-10 flex items-center gap-3">
          <span className="font-mono">02 / Stack</span>
          <span className="inline-block w-12 h-px bg-white/30" />
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-16 max-w-3xl">
          The tools I reach for
          <span className="text-[#FF3333]">.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              data-testid={`skill-cat-${cat.key}`}
              className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-white/10 p-6"
            >
              <div className="label-overline mb-5 text-[#FF3333]">
                {cat.label}
              </div>

              <ul className="space-y-3">
                {(skills[cat.key] || []).map((s) => (
                  <li
                    key={s}
                    className="font-mono text-sm text-white/90 flex items-center gap-2"
                  >
                    <span className="text-white/30">›</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}