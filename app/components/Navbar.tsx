"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled ? "px-4 pt-3" : "px-0 pt-0"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 lg:px-10 ${
          scrolled
            ? "rounded-2xl border border-white/[0.08] bg-[#080b10]/80 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl"
            : "py-6"
        }`}
      >
        {/* Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06]">
            <span className="text-sm font-bold text-cyan-300">
              U
            </span>

            <span className="absolute inset-0 rounded-xl border border-cyan-400/0 transition group-hover:border-cyan-400/30 group-hover:scale-110" />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-tight text-white">
              Utkarsh Vanjari
            </p>

            <p className="text-[9px] uppercase tracking-[0.25em] text-zinc-600">
              Cybersecurity
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-[11px] font-medium text-zinc-500 transition-all duration-300 hover:bg-white/[0.04] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Contact CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2.5 text-[11px] font-semibold text-cyan-300 transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/[0.12] sm:flex"
        >
          Let&apos;s Talk
          <span>↗</span>
        </a>

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-300 lg:hidden"
          aria-label="Toggle navigation"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-px w-5 bg-current transition ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />

            <span
              className={`block h-px w-5 bg-current transition ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/[0.08] bg-[#080b10]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 block rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-black"
          >
            Let&apos;s Talk →
          </a>
        </div>
      )}
    </header>
  );
}