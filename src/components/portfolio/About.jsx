import React from "react";

export default function About({ profile }) {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-40 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="label-overline mb-10 flex items-center gap-3">
          <span className="font-mono">01 / About</span>
          <span className="inline-block w-12 h-px bg-white/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bio */}
          <div className="md:col-span-7 bg-[#121212] border border-white/10 p-8 md:p-12">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-8">
              Engineer.<br />
              <span className="text-white/50">Designer.</span>
              <br />
              Operator<span className="text-[#FF3333]">.</span>
            </h2>

            <p
              data-testid="about-bio"
              className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
            >
              {profile.bio}
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {[
                "Clean architecture",
                "Type-safe systems",
                "Design systems",
                "Observability",
              ].map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 border border-white/15 text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            <div
              className="relative overflow-hidden border border-white/10 bg-[#121212] min-h-[260px]"
              style={{
                backgroundImage:
                  "url('https://images.pexels.com/photos/14016664/pexels-photo-14016664.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "grayscale(80%) contrast(1.05)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-4 left-4 label-overline text-white">
                The studio · Berlin
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Stat
                label="Years exp"
                value={`${profile.years_experience}+`}
              />
              <Stat
                label="Shipped"
                value={`${profile.shipped_projects}`}
              />
              <Stat
                label="OSS commits"
                value={`${profile.open_source_commits}+`}
              />
              <Stat
                label="Latency"
                value="<100ms"
                accent
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div
      className={`p-5 border border-white/10 ${
        accent ? "bg-[#FF3333] text-white" : "bg-[#121212] text-white"
      }`}
    >
      <div
        className={`font-mono text-[10px] tracking-[0.2em] uppercase mb-3 ${
          accent ? "text-white/80" : "text-white/50"
        }`}
      >
        {label}
      </div>

      <div className="font-display text-3xl">{value}</div>
    </div>
  );
}