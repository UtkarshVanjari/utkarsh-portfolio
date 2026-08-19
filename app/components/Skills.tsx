"use client";

import { useState } from "react";

type SkillCategory = {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  accent: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    id: "security",
    number: "01",
    icon: "◈",
    title: "Cybersecurity & Security Tools",
    description:
      "Security assessment, vulnerability analysis, reconnaissance and security monitoring tools.",
    accent: "cyan",
    skills: [
      "Nessus",
      "Burp Suite",
      "Shodan",
      "Maltego",
      "Wazuh",
      "Splunk",
    ],
  },

  {
    id: "ai",
    number: "02",
    icon: "✦",
    title: "AI & Security",
    description:
      "Using AI and modern LLM technologies to support cybersecurity analysis, detection and automation.",
    accent: "violet",
    skills: [
      "AI for Cybersecurity",
      "AI-assisted Threat Detection",
      "AI-assisted Log Analysis",
      "AI Security Automation",
      "LLM / Generative AI",
      "Prompt Engineering",
      "AI-assisted SOC Operations",
    ],
  },

  {
    id: "soc",
    number: "03",
    icon: "◎",
    title: "SOC & Blue Team",
    description:
      "Security operations, monitoring, detection and incident response capabilities.",
    accent: "emerald",
    skills: [
      "SIEM",
      "EDR / XDR",
      "Log Analysis",
      "Threat Detection",
      "Incident Response",
      "Security Monitoring",
      "MITRE ATT&CK",
    ],
  },

  {
    id: "cloud",
    number: "04",
    icon: "☁",
    title: "Cloud & DevSecOps",
    description:
      "Cloud infrastructure, containers, automation and security-focused development practices.",
    accent: "blue",
    skills: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "Git / GitHub",
      "CI/CD",
      "DevSecOps",
    ],
  },

  {
    id: "programming",
    number: "05",
    icon: "</>",
    title: "Programming / Scripting",
    description:
      "Programming and scripting technologies used for automation, security tasks and development.",
    accent: "amber",
    skills: [
      "Python",
      "PowerShell",
      "Bash / Shell Scripting",
      "Java",
    ],
  },

  {
    id: "database",
    number: "06",
    icon: "▣",
    title: "Databases",
    description:
      "Relational and NoSQL database technologies for application and data management.",
    accent: "pink",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Oracle Database",
      "NoSQL",
      "SQL",
    ],
  },
];

const accentClasses: Record<
  string,
  {
    border: string;
    glow: string;
    icon: string;
    badge: string;
    dot: string;
    hover: string;
  }
> = {
  cyan: {
    border: "border-cyan-400/15",
    glow: "bg-cyan-400/[0.05]",
    icon: "text-cyan-300",
    badge: "border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-300",
    dot: "bg-cyan-400",
    hover: "hover:border-cyan-400/30 hover:shadow-[0_20px_70px_rgba(34,211,238,0.08)]",
  },

  violet: {
    border: "border-violet-400/15",
    glow: "bg-violet-400/[0.05]",
    icon: "text-violet-300",
    badge: "border-violet-400/20 bg-violet-400/[0.05] text-violet-300",
    dot: "bg-violet-400",
    hover: "hover:border-violet-400/30 hover:shadow-[0_20px_70px_rgba(167,139,250,0.08)]",
  },

  emerald: {
    border: "border-emerald-400/15",
    glow: "bg-emerald-400/[0.05]",
    icon: "text-emerald-300",
    badge: "border-emerald-400/20 bg-emerald-400/[0.05] text-emerald-300",
    dot: "bg-emerald-400",
    hover: "hover:border-emerald-400/30 hover:shadow-[0_20px_70px_rgba(52,211,153,0.08)]",
  },

  blue: {
    border: "border-blue-400/15",
    glow: "bg-blue-400/[0.05]",
    icon: "text-blue-300",
    badge: "border-blue-400/20 bg-blue-400/[0.05] text-blue-300",
    dot: "bg-blue-400",
    hover: "hover:border-blue-400/30 hover:shadow-[0_20px_70px_rgba(96,165,250,0.08)]",
  },

  amber: {
    border: "border-amber-400/15",
    glow: "bg-amber-400/[0.05]",
    icon: "text-amber-300",
    badge: "border-amber-400/20 bg-amber-400/[0.05] text-amber-300",
    dot: "bg-amber-400",
    hover: "hover:border-amber-400/30 hover:shadow-[0_20px_70px_rgba(251,191,36,0.08)]",
  },

  pink: {
    border: "border-pink-400/15",
    glow: "bg-pink-400/[0.05]",
    icon: "text-pink-300",
    badge: "border-pink-400/20 bg-pink-400/[0.05] text-pink-300",
    dot: "bg-pink-400",
    hover: "hover:border-pink-400/30 hover:shadow-[0_20px_70px_rgba(244,114,182,0.08)]",
  },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-28 lg:px-10 lg:py-36"
    >
      {/* =====================================================
          BACKGROUND ATMOSPHERE
      ====================================================== */}

      <div className="pointer-events-none absolute left-[-10%] top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.025] blur-[150px]" />

      <div className="pointer-events-none absolute right-[-10%] top-[35%] h-[600px] w-[600px] rounded-full bg-violet-500/[0.03] blur-[170px]" />

      <div className="pointer-events-none absolute bottom-[-20%] left-[30%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.025] blur-[160px]" />

      {/* =====================================================
          SUBTLE GRID
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.018]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* ===================================================
            SECTION HEADER
        ==================================================== */}

        <div className="mb-16">

          <div className="mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">

            <span className="text-cyan-400">
              04
            </span>

            <span className="text-zinc-800">
              //
            </span>

            <span>
              Technical Arsenal
            </span>

          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <h2 className="text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">

                Skills &

                <br />

                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                  Technologies.
                </span>

              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
                A growing technical stack built around cybersecurity,
                security operations, cloud infrastructure, AI-assisted
                security and modern development practices.
              </p>

            </div>

            {/* SYSTEM STATUS */}

            <div className="flex items-center gap-3 self-start rounded-xl border border-emerald-400/15 bg-emerald-400/[0.035] px-4 py-3 lg:self-end">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

              </span>

              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-emerald-400">
                Skills / Active Learning
              </span>

            </div>

          </div>

        </div>

        {/* ===================================================
            CATEGORY GRID
        ==================================================== */}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((category) => {

            const colors = accentClasses[category.accent];

            const isActive =
              activeCategory === category.id;

            return (
              <div
                key={category.id}
                onMouseEnter={() =>
                  setActiveCategory(category.id)
                }
                onMouseLeave={() =>
                  setActiveCategory(null)
                }
                className={`group relative overflow-hidden rounded-2xl border bg-[#05070d]/70 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${colors.border} ${colors.hover}`}
              >

                {/* CARD GLOW */}

                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full blur-[70px] transition-opacity duration-500 ${
                    colors.glow
                  } ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* TOP LINE */}

                <div className="mb-7 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-white/[0.025] font-mono text-sm ${colors.border} ${colors.icon}`}
                    >
                      {category.icon}
                    </div>

                    <span className="font-mono text-[8px] tracking-[0.25em] text-zinc-700">
                      {category.number}
                    </span>

                  </div>

                  <span
                    className={`h-1.5 w-1.5 rounded-full ${colors.dot} opacity-60 transition-all duration-300 group-hover:scale-150 group-hover:opacity-100`}
                  />

                </div>

                {/* TITLE */}

                <h3 className="relative text-xl font-semibold tracking-tight text-white">
                  {category.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="mt-3 min-h-[48px] text-xs leading-6 text-zinc-600">
                  {category.description}
                </p>

                {/* DIVIDER */}

                <div className="my-6 h-px bg-white/[0.06]" />

                {/* SKILLS */}

                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill, index) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-2.5 py-2 font-mono text-[9px] tracking-wide transition-all duration-300 ${
                        colors.badge
                      } ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "opacity-80 group-hover:opacity-100"
                      }`}
                      style={{
                        transitionDelay: `${index * 25}ms`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}

                </div>

                {/* BOTTOM SYSTEM LABEL */}

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.05] pt-4">

                  <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-zinc-700">
                    MODULE_{category.number}
                  </span>

                  <span
                    className={`font-mono text-[7px] uppercase tracking-[0.18em] opacity-0 transition-all duration-300 group-hover:opacity-100 ${colors.icon}`}
                  >
                    ACTIVE →
                  </span>

                </div>

              </div>
            );
          })}

        </div>

        {/* ===================================================
            BOTTOM TECH STRIP
        ==================================================== */}

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.06] bg-black/[0.15] backdrop-blur-xl">

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-5 sm:justify-between">

            <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-zinc-700">
              TECH_STACK // UTV
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">

              {[
                "SECURITY",
                "AI",
                "SOC",
                "CLOUD",
                "DEVSECOPS",
                "DATABASE",
              ].map((item) => (
                <span
                  key={item}
                  className="font-mono text-[7px] tracking-[0.18em] text-zinc-600 transition-colors duration-300 hover:text-cyan-400"
                >
                  {item}
                </span>
              ))}

            </div>

            <span className="font-mono text-[8px] text-cyan-400/50">
              06 MODULES
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}