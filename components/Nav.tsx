"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "#road", label: "Road" },
    { href: "#strategy", label: "Strategy" },
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="page-container">
        <div
          className={`flex items-center justify-between h-14 px-5 rounded-2xl transition-all duration-300 ${
            scrolled ? "neu-raised" : ""
          }`}
        >
          <a
            href="#"
            className="font-display font-extrabold text-sm tracking-[0.15em] uppercase text-ink no-underline flex items-center gap-2"
          >
            <span className="w-8 h-8 rounded-xl neu-flat flex items-center justify-center text-accent font-bold text-sm">
              E
            </span>
            <span className="hidden sm:inline">Elina</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-xl text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a href="mailto:ellesargsyan@gmail.com" className="btn-primary hidden md:inline-flex text-xs py-2.5 px-5">
            Let&apos;s talk
          </a>

          <button
            className="md:hidden w-10 h-10 rounded-xl neu-flat flex flex-col items-center justify-center gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-4 h-0.5 bg-ink rounded transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`w-4 h-0.5 bg-ink rounded transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-4 h-0.5 bg-ink rounded transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-3 neu-raised p-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-3 rounded-xl text-sm font-medium text-ink-muted"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="mailto:ellesargsyan@gmail.com" className="btn-primary justify-center mt-2">
              Let&apos;s talk
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
