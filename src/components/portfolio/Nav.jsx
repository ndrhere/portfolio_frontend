import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
        <button
          data-testid="nav-logo"
          onClick={() => go("hero")}
          className="font-mono text-sm tracking-tight text-white flex items-center gap-2"
        >
          <span className="inline-block w-2 h-2 bg-[#FF3333]" />
          <span>narendra.chawda</span>
          <span className="text-white/40">/dev</span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className="nav-link font-mono text-xs tracking-[0.2em] uppercase"
            >
              {l.label}
            </button>
          ))}

          <button
            data-testid="nav-cta"
            onClick={() => go("contact")}
            className="bg-[#FF3333] text-white px-5 py-2.5 font-mono text-xs tracking-[0.2em] uppercase font-bold hover:bg-white hover:text-black transition-colors duration-200"
          >
            Hire Me
          </button>
        </nav>

        <button
          data-testid="nav-toggle"
          className="md:hidden text-white"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-nav"
          className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`mobile-nav-link-${l.id}`}
                onClick={() => go(l.id)}
                className="font-mono text-sm tracking-[0.2em] uppercase text-left text-white/90"
              >
                {l.label}
              </button>
            ))}

            <button
              data-testid="mobile-nav-cta"
              onClick={() => go("contact")}
              className="bg-[#FF3333] text-white px-5 py-3 font-mono text-xs tracking-[0.2em] uppercase font-bold mt-2 text-left"
            >
              Hire Me →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}