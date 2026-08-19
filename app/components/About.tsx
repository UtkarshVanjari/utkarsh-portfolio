"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll("[data-about-card]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-5");
            entry.target.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const focusAreas = [
    {
      number: "01",
      code: "SECURITY.CORE",
      title: "Cyber Security",
      description:
        "Threat detection, security analysis, log analysis, incident response and security monitoring.",
      accent: "cyan",
      icon: "◈",
    },
    {
      number: "02",
      code: "CLOUD.OPS",
      title: "Cloud Technology",
      description:
        "Cloud infrastructure, IAM, scalable architecture and security-focused cloud solutions.",
      accent: "blue",
      icon: "◉",
    },
    {
      number: "03",
      code: "PIPELINE.SEC",
      title: "DevSecOps",
      description:
        "CI/CD, automation, container security and integrating security throughout the development lifecycle.",
      accent: "violet",
      icon: "◇",
    },
    {
      number: "04",
      code: "LEARNING.ENGINE",
      title: "Continuous Learning",
      description:
        "Exploring new technologies, security tools, cloud platforms and building practical projects.",
      accent: "emerald",
      icon: "∞",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
    >
      {/* =====================================================
          SECTION HEADER
      ====================================================== */}

      <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

        <div>
          <div className="mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em]">
            <span className="text-cyan-400">
              01
            </span>

            <span className="text-zinc-700">
              //
            </span>

            <span className="text-zinc-600">
              IDENTITY.PROFILE
            </span>

            <span className="ml-2 h-px w-16 bg-gradient-to-r from-cyan-400/40 to-transparent" />
          </div>

          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
            Curious by nature.
            <br />

            <span className="bg-gradient-to-r from-zinc-400 via-zinc-500 to-zinc-700 bg-clip-text text-transparent">
              Security by mindset.
            </span>
          </h2>
        </div>

        <div className="max-w-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
            PROFILE_STATUS
          </p>

          <p className="mt-3 text-sm leading-7 text-zinc-500">
            Understanding systems, identifying weaknesses and building
            practical security solutions.
          </p>
        </div>
      </div>

      {/* =====================================================
          MAIN PROFILE PANEL
      ====================================================== */}

      <div
        data-about-card
        className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#05070d]/70 opacity-0 translate-y-5 backdrop-blur-xl transition-all duration-700"
      >
        {/* Decorative Glow */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/[0.035] blur-[100px]" />

        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

          {/* =================================================
              LEFT PROFILE ID
          ================================================== */}

          <div className="relative border-b border-white/[0.07] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">

            {/* Corner markers */}

            <div className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-cyan-400/20" />

            <div className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-cyan-400/20" />

            {/* Profile header */}

            <div className="flex items-center justify-between">

              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-zinc-600">
                PROFILE_ID
              </span>

              <span className="flex items-center gap-2 font-mono text-[8px] text-emerald-400/80">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                VERIFIED
              </span>

            </div>

            {/* Avatar */}

            <div className="mt-10 flex items-center justify-center">

              <div className="relative">

                <div className="absolute -inset-3 rounded-full border border-dashed border-cyan-400/15 animate-[spin_25s_linear_infinite]" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] to-violet-500/[0.06] shadow-[0_0_60px_rgba(34,211,238,0.08)]">

                  <span className="text-4xl font-semibold tracking-[-0.06em] text-cyan-200">
                    UV
                  </span>

                </div>

              </div>

            </div>

            {/* Name */}

            <div className="mt-9 text-center">

              <h3 className="text-xl font-semibold text-white">
                Utkarsh Vanjari
              </h3>

              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                Cyber Security × Cloud
              </p>

            </div>

            {/* Identity Data */}

            <div className="mt-10 space-y-3">

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">

                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-600">
                  Location
                </span>

                <span className="text-xs text-zinc-400">
                  Mumbai, India
                </span>

              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">

                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-600">
                  Domain
                </span>

                <span className="text-xs text-zinc-400">
                  Cybersecurity
                </span>

              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">

                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-600">
                  Status
                </span>

                <span className="flex items-center gap-2 text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available
                </span>

              </div>

            </div>

            {/* Terminal */}

            <div className="mt-8 rounded-xl border border-white/[0.06] bg-black/30 p-4">

              <p className="font-mono text-[9px] leading-6 text-zinc-600">

                <span className="text-cyan-400/70">
                  $
                </span>{" "}
                cat profile.txt

                <br />

                <span className="text-zinc-500">
                  specialization:
                </span>{" "}
                <span className="text-zinc-300">
                  Cloud Technology & Information Security
                </span>

                <br />

                <span className="text-zinc-500">
                  mindset:
                </span>{" "}
                <span className="text-cyan-300">
                  LEARN • BUILD • SECURE
                </span>

              </p>

            </div>

          </div>

          {/* =================================================
              RIGHT CONTENT
          ================================================== */}

          <div className="p-7 sm:p-10 lg:p-12">

            {/* Intro */}

            <div className="max-w-3xl">

              <p className="text-lg leading-8 text-zinc-300 sm:text-xl">

                I&apos;m{" "}

                <span className="font-medium text-white">
                  Utkarsh Vanjari
                </span>
                , a Computer Science student specializing in Cloud Technology
                and Information Security. My primary interests lie in Cyber
                Security, Cloud Technology and DevSecOps.

              </p>

              <p className="mt-6 text-sm leading-8 text-zinc-500 sm:text-base">

                I enjoy understanding how systems work, identifying where they
                can be strengthened, and turning that understanding into
                practical security solutions. My approach is simple — learn
                the technology, build with it, break it in a controlled
                environment, and understand how to secure it better.

              </p>

              <p className="mt-6 text-sm leading-8 text-zinc-500 sm:text-base">

                My hands-on exposure includes security monitoring, threat
                analysis, log analysis, incident response, cloud
                infrastructure and security-focused projects. I have also
                gained practical experience through my cybersecurity
                internship at Maharashtra Cyber.

              </p>

            </div>

            {/* =================================================
                FOCUS AREAS
            ================================================== */}

            <div className="mt-12">

              <div className="mb-6 flex items-center justify-between">

                <div>

                  <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                    SYSTEM_MODULES
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-white">
                    Areas of Focus
                  </h3>

                </div>

                <span className="hidden font-mono text-[8px] text-cyan-400/50 sm:block">
                  04 MODULES
                </span>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {focusAreas.map((area) => (
                  <div
                    key={area.number}
                    className="group/module relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.04]"
                  >

                    {/* Hover light */}

                    <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/[0.05] blur-2xl opacity-0 transition duration-500 group-hover/module:opacity-100" />

                    <div className="relative flex items-start justify-between">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] text-cyan-300 transition-transform duration-300 group-hover/module:scale-105">
                        {area.icon}
                      </div>

                      <span className="font-mono text-[9px] text-zinc-700 transition group-hover/module:text-cyan-400">
                        {area.number}
                      </span>

                    </div>

                    <div className="relative mt-5">

                      <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-zinc-700">
                        {area.code}
                      </p>

                      <h4 className="mt-2 text-sm font-semibold text-white">
                        {area.title}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-zinc-500">
                        {area.description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>
        </div>

        {/* Bottom system bar */}

        <div className="flex flex-col gap-2 border-t border-white/[0.07] bg-black/20 px-7 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">

          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-700">
            PROFILE.SCAN // COMPLETE
          </span>

          <span className="font-mono text-[8px] text-emerald-400/60">
            STATUS: OPERATIONAL
          </span>

        </div>

      </div>

      {/* =====================================================
          PRACTICAL EXPOSURE
      ====================================================== */}

      <div
        data-about-card
        className="group relative mt-6 overflow-hidden rounded-2xl border border-cyan-400/10 bg-gradient-to-r from-cyan-400/[0.045] via-transparent to-violet-500/[0.025] p-6 opacity-0 translate-y-5 transition-all duration-700 delay-150 hover:border-cyan-400/20"
      >

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-start gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] font-mono text-sm text-cyan-300">
              MC
            </div>

            <div>

              <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-cyan-400/60">
                PRACTICAL_EXPOSURE
              </p>

              <p className="mt-2 text-sm font-medium text-white">
                Maharashtra Cyber
              </p>

              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Cybersecurity analysis • Threat research • Incident
                investigation
              </p>

            </div>

          </div>

          <a
            href="#experience"
            className="group/link inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-2.5 text-xs font-medium text-zinc-400 transition hover:border-cyan-400/20 hover:text-cyan-300"
          >
            View experience

            <span className="transition-transform duration-300 group-hover/link:translate-x-1">
              →
            </span>

          </a>

        </div>

      </div>

    </section>
  );
}