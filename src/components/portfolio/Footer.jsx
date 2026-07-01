import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-white/10 pt-24 pb-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display text-[20vw] md:text-[16vw] text-white leading-none mb-12 break-all">
          {profile.name.toUpperCase().replace(" ", " ")}
          <span className="text-[#FF3333]">.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-white/10 pt-10">
          <div>
            <div className="label-overline mb-3">Reach</div>
            <a
              href={`mailto:${profile.email}`}
              data-testid="footer-email"
              className="font-mono text-sm text-white hover:text-[#FF3333] transition-colors"
            >
              {profile.email}
            </a>
          </div>

          <div>
            <div className="label-overline mb-3">Elsewhere</div>
            <div className="flex gap-3">
              <Social
                href={profile.socials?.github}
                icon={<Github size={15} />}
                testId="footer-github"
                label="GitHub"
              />
              <Social
                href={profile.socials?.linkedin}
                icon={<Linkedin size={15} />}
                testId="footer-linkedin"
                label="LinkedIn"
              />
              <Social
                href={profile.socials?.twitter}
                icon={<Twitter size={15} />}
                testId="footer-twitter"
                label="Twitter"
              />
            </div>
          </div>

          <div className="md:text-right">
            <div className="label-overline mb-3">Status</div>
            <span className="font-mono text-sm text-white">
              <span className="text-[#FF3333]">●</span> Available · Q1 / 2026
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row gap-4 md:items-center md:justify-between font-mono text-xs text-white/40">
          <span>
            © {year} {profile.name}. Crafted with care · No cookies, no tracking.
          </span>
          <span>v1.0.0 — built with React · FastAPI · MongoDB</span>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, icon, testId, label }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      data-testid={testId}
      className="w-10 h-10 border border-white/15 flex items-center justify-center text-white hover:bg-[#FF3333] hover:border-[#FF3333] transition-colors"
    >
      {icon}
    </a>
  );
}