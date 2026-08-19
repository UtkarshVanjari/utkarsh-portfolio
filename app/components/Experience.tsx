"use client";

import { useEffect, useRef } from "react";

const experience = {
  organization: "Maharashtra Cyber",
  role: "Cyber Security Intern",
  location: "Maharashtra Cyber Headquarters",
  period: "2025 — Present",
  description:
    "Gained practical exposure to cybersecurity operations, security analysis and cyber investigation in a real-world security environment.",
  highlights: [
    "Security Monitoring",
    "Threat Analysis",
    "Log Analysis",
    "Incident Response",
    "Vulnerability Assessment",
    "Cyber Investigation",
  ],
  learning: [
    "Incident Triage",
    "Threat Detection",
    "Digital Investigation",
    "Security Operations",
  ],
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-8");
            entry.target.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">

        <div data-reveal className="opacity-0 translate-y-8 transition-all duration-1000">

          <div className="mb-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.25em]">
            <span className="text-cyan-400">
              02
            </span>

            <span className="text-zinc-700">
              //
            </span>

            <span className="text-zinc-600">
              EXPERIENCE.LOG
            </span>

            <span className="h-px w-16 bg-gradient-to-r from-cyan-400/40 to-transparent" />
          </div>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6rem]">
            Where curiosity
            <br />

            <span className="bg-gradient-to-r from-zinc-400 via-zinc-500 to-zinc-700 bg-clip-text text-transparent">
              met real-world security.
            </span>
          </h2>

        </div>

        <div
          data-reveal
          className="opacity-0 translate-y-8 transition-all delay-150 duration-1000"
        >

          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-700">
            EXPERIENCE_STATUS
          </p>

          <div className="mt-4 flex items-center gap-3">

            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>

            <span className="text-sm font-medium text-emerald-300">
              Active Experience
            </span>

          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-500">
            Practical exposure to security operations, analysis and cyber
            investigation in a real-world environment.
          </p>

        </div>

      </div>

      {/* =====================================================
          EXPERIENCE FEATURE
      ====================================================== */}

      <article
        data-reveal
        className="group relative opacity-0 translate-y-8 transition-all delay-200 duration-1000"
      >

        {/* Decorative Number */}

        <div className="pointer-events-none absolute -left-2 -top-16 hidden font-mono text-[8rem] font-semibold leading-none tracking-[-0.1em] text-white/[0.018] lg:block">
          01
        </div>

        {/* Main Experience Frame */}

        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[#05070d]/70 backdrop-blur-xl">

          {/* Top Line */}

          <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

          {/* =================================================
              ORGANIZATION HEADER
          ================================================== */}

          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:p-14">

            {/* LEFT */}

            <div>

              <div className="flex items-center justify-between">

                <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-zinc-600">
                  ORGANIZATION
                </span>

                <span className="font-mono text-[8px] text-cyan-400/60">
                  01 / 01
                </span>

              </div>

              {/* Organization Mark */}

              <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[0.08] to-violet-500/[0.05] shadow-[0_0_50px_rgba(34,211,238,0.06)]">

                <span className="font-mono text-xl font-semibold text-cyan-300">
                  MC
                </span>

              </div>

              <p className="mt-7 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {experience.organization}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {experience.location}
              </p>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/15 bg-emerald-400/[0.035] px-4 py-2">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-emerald-300">
                  {experience.period}
                </span>

              </div>

            </div>

            {/* RIGHT */}

            <div className="lg:pl-8">

              <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-cyan-400/60">
                ROLE
              </p>

              <h3 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                {experience.role}
              </h3>

              <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                {experience.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">

                {experience.learning.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500 transition duration-300 hover:border-cyan-400/20 hover:text-cyan-300"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </div>

          {/* =================================================
              WORK AREAS
          ================================================== */}

          <div className="border-t border-white/[0.07]">

            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

              {/* Section Label */}

              <div className="border-b border-white/[0.07] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">

                <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-zinc-600">
                  AREAS_OF_WORK
                </p>

                <h4 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                  What I worked around.
                </h4>

                <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-600">
                  Practical exposure across multiple parts of cybersecurity
                  operations and investigation.
                </p>

                <div className="mt-10 hidden lg:block">

                  <div className="h-px w-24 bg-gradient-to-r from-cyan-400/40 to-transparent" />

                  <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-700">
                    SECURITY // OPERATIONS // INVESTIGATION
                  </p>

                </div>

              </div>

              {/* Areas */}

              <div className="grid sm:grid-cols-2">

                {experience.highlights.map((item, index) => (
                  <div
                    key={item}
                    className="group/work relative border-b border-white/[0.07] p-7 transition duration-500 hover:bg-cyan-400/[0.025] sm:p-8"
                  >

                    {/* Vertical separator */}

                    {index % 2 === 0 && (
                      <div className="absolute right-0 top-8 hidden h-12 w-px bg-white/[0.06] sm:block" />
                    )}

                    {/* Number */}

                    <div className="flex items-center justify-between">

                      <span className="font-mono text-[9px] text-zinc-700 transition group-hover/work:text-cyan-400">
                        0{index + 1}
                      </span>

                      <span className="text-zinc-800 transition group-hover/work:text-cyan-400">
                        ↗
                      </span>

                    </div>

                    {/* Title */}

                    <h5 className="mt-10 text-lg font-medium tracking-tight text-zinc-300 transition duration-300 group-hover/work:translate-x-1 group-hover/work:text-white">
                      {item}
                    </h5>

                    {/* Bottom line */}

                    <div className="mt-5 h-px w-10 bg-white/[0.08] transition-all duration-500 group-hover/work:w-20 group-hover/work:bg-cyan-400/50" />

                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* =================================================
              EXPERIENCE FOOTER
          ================================================== */}

          <div className="flex flex-col gap-4 border-t border-white/[0.07] bg-black/20 px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">

            <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-700">

              <span>
                Security Operations
              </span>

              <span className="text-zinc-800">
                /
              </span>

              <span>
                Investigation
              </span>

              <span className="text-zinc-800">
                /
              </span>

              <span>
                Threat Analysis
              </span>

            </div>

            <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-cyan-400/60">
              EXPERIENCE → SECURITY
            </span>

          </div>

        </div>

      </article>

    </section>
  );
}