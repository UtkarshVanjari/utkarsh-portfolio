"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Phishing Detection Web Application",
    description:
      "A security-focused web application built to identify and analyze potentially malicious URLs and phishing attempts, turning cybersecurity concepts into a practical detection tool.",
    tags: ["Python", "Flask", "Cyber Security", "Phishing Detection"],
    type: "Security",
    github:
      "https://github.com/UtkarshVanjari/phishing-detection-web-application",
  },
  {
    number: "02",
    title: "Harmony App — DevOps",
    description:
      "A DevOps-focused application project exploring modern development, deployment and infrastructure practices with an emphasis on automation and reliable delivery.",
    tags: ["DevOps", "CI/CD", "Docker", "Cloud"],
    type: "DevOps",
    github: "https://github.com/UtkarshVanjari/Harmony-App-Devops",
  },
  {
    number: "03",
    title: "ELK / Elastic Security Project",
    description:
      "A security monitoring project built around the Elastic Stack for collecting, processing, searching and visualizing logs to support security analysis and monitoring.",
    tags: ["Elasticsearch", "Logstash", "Kibana", "SIEM"],
    type: "Security Monitoring",
    github: "https://github.com/UtkarshVanjari/ELK-Elastic-Project",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll("[data-project]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-10");
            entry.target.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">

        <div
          data-project
          className="opacity-0 translate-y-10 transition-all duration-1000"
        >
          <div className="mb-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.25em]">
            <span className="text-cyan-400">
              03
            </span>

            <span className="text-zinc-700">
              //
            </span>

            <span className="text-zinc-600">
              PROJECT.LAB
            </span>

            <span className="h-px w-16 bg-gradient-to-r from-cyan-400/40 to-transparent" />
          </div>

          <h2 className="max-w-5xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6rem]">
            Ideas turned into
            <br />

            <span className="bg-gradient-to-r from-zinc-400 via-zinc-500 to-zinc-700 bg-clip-text text-transparent">
              working systems.
            </span>
          </h2>
        </div>

        <div
          data-project
          className="opacity-0 translate-y-10 transition-all delay-150 duration-1000"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-700">
            PROJECT_INDEX
          </p>

          <div className="mt-4 flex items-end gap-3">
            <span className="text-5xl font-semibold tracking-[-0.06em] text-white">
              03
            </span>

            <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.15em] text-zinc-600">
              Selected builds
            </span>
          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-500">
            Cybersecurity, DevOps and security-monitoring projects built
            through hands-on experimentation and practical learning.
          </p>
        </div>
      </div>

      {/* =====================================================
          PROJECT LIST
      ====================================================== */}

      <div className="space-y-6">
        {projects.map((project, index) => (
          <article
            key={project.number}
            data-project
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[#05070d]/70 opacity-0 translate-y-10 backdrop-blur-xl transition-all duration-1000 hover:-translate-y-1 hover:border-cyan-400/20"
            style={{
              transitionDelay: `${index * 120}ms`,
            }}
          >
            {/* Ambient Glow */}

            <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-cyan-400/[0.025] blur-[100px] transition duration-700 group-hover:bg-cyan-400/[0.07]" />

            {/* =================================================
                TOP PROJECT BAR
            ================================================== */}

            <div className="flex items-center justify-between border-b border-white/[0.07] px-7 py-4 sm:px-10">

              <div className="flex items-center gap-3">

                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-zinc-700">
                  PROJECT
                </span>

                <span className="font-mono text-[9px] text-cyan-400/70">
                  {project.number}
                </span>

              </div>

              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-emerald-400/70">

                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                BUILT

              </span>

            </div>

            {/* =================================================
                PROJECT BODY
            ================================================== */}

            <div className="grid lg:grid-cols-[0.38fr_1fr_0.3fr]">

              {/* NUMBER / INDEX */}

              <div className="hidden border-r border-white/[0.07] p-10 lg:block">

                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-zinc-700">
                  INDEX
                </span>

                <p className="mt-5 text-7xl font-semibold leading-none tracking-[-0.08em] text-white/[0.06] transition duration-500 group-hover:text-cyan-400/[0.12]">
                  {project.number}
                </p>

                <div className="mt-10 h-px w-12 bg-gradient-to-r from-cyan-400/40 to-transparent" />

                <p className="mt-4 max-w-[120px] font-mono text-[8px] uppercase leading-5 tracking-[0.12em] text-zinc-700">
                  Build
                  <br />
                  Secure
                  <br />
                  Deploy
                </p>

              </div>

              {/* MAIN CONTENT */}

              <div className="p-7 sm:p-10 lg:p-12">

                {/* Category */}

                <div className="flex flex-wrap items-center gap-3">

                  <span className="rounded-full border border-cyan-400/10 bg-cyan-400/[0.04] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-cyan-400/70">
                    {project.type}
                  </span>

                  <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-700">
                    2025 / 2026
                  </span>

                </div>

                {/* Title */}

                <h3 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1] tracking-[-0.045em] text-white transition duration-500 group-hover:text-cyan-50 sm:text-4xl lg:text-5xl">
                  {project.title}
                </h3>

                {/* Description */}

                <p className="mt-6 max-w-2xl text-sm leading-8 text-zinc-500 sm:text-base">
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="mt-8 flex flex-wrap gap-2">

                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500 transition duration-300 group-hover:border-white/[0.1] group-hover:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              </div>

              {/* ACTION */}

              <div className="flex items-end border-t border-white/[0.07] p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-xs font-medium text-zinc-400 transition duration-300 hover:border-cyan-400/25 hover:bg-cyan-400/[0.05] hover:text-cyan-300"
                >
                  <span>
                    View on GitHub
                  </span>

                  <span className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
                    ↗
                  </span>
                </a>

              </div>

            </div>

            {/* =================================================
                PROJECT FOOTER
            ================================================== */}

            <div className="flex flex-col gap-3 border-t border-white/[0.07] bg-black/20 px-7 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">

              <div className="flex items-center gap-3">

                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-700">
                  UTKARSH.V
                </span>

                <span className="text-zinc-800">
                  /
                </span>

                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-700">
                  {project.type}
                </span>

              </div>

              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-400/50">
                SYSTEM.BUILT
              </span>

            </div>
          </article>
        ))}
      </div>

      {/* =====================================================
          GITHUB FOOTER
      ====================================================== */}

      <div
        data-project
        className="mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-7 opacity-0 translate-y-10 transition-all duration-1000 sm:flex-row sm:items-center sm:justify-between"
      >

        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-700">
          MORE_BUILDS // COMING_SOON
        </p>

        <a
          href="https://github.com/UtkarshVanjari"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 text-xs font-medium text-cyan-400/60 transition hover:text-cyan-300"
        >
          Explore GitHub

          <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </a>

      </div>
    </section>
  );
}