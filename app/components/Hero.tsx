"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = [
    "Cybersecurity Enthusiast",
    "SOC & Security Analyst",
    "Cloud Security Learner",
    "Future Security Engineer",
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let index = 0;

    setTypedText("");

    const interval = setInterval(() => {
      setTypedText(currentRole.slice(0, index + 1));
      index++;

      if (index >= currentRole.length) {
        clearInterval(interval);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1800);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [roleIndex]);

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-10"
    >
      {/* =====================================================
          SUBTLE HERO GRID
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.025]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* =====================================================
          HERO AMBIENT LIGHTS
      ====================================================== */}

      <div className="pointer-events-none absolute left-[5%] top-[10%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.035] blur-[150px]" />

      <div className="pointer-events-none absolute right-[5%] top-[15%] h-[600px] w-[600px] rounded-full bg-violet-600/[0.04] blur-[160px]" />

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-4">

        {/* ===================================================
            LEFT — PERSONAL IDENTITY
        ==================================================== */}

        <div>

          {/* System Status */}

          <div className="mb-7 flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em]">

            <span className="rounded-md border border-emerald-400/20 bg-emerald-400/[0.04] px-3 py-1.5 text-emerald-300">
              SYS.ONLINE
            </span>

            <span className="text-zinc-700">
              //
            </span>

            <span className="text-zinc-600">
              SECURITY_OPERATIONS
            </span>

            <span className="ml-auto flex items-center gap-2 text-emerald-400/70">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              ACTIVE
            </span>

          </div>

          {/* Terminal */}

          <div className="mb-6 font-mono text-xs text-zinc-600">
            <span className="text-cyan-400/70">$</span>{" "}
            whoami
          </div>

          {/* Name */}

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6rem]">

            Utkarsh

            <br />

            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
              Vanjari
            </span>

          </h1>

          {/* Typing Role */}

          <div className="mt-8 flex min-h-7 items-center gap-3">

            <div className="h-px w-8 bg-cyan-400/50" />

            <p className="font-mono text-sm text-zinc-400 sm:text-base">
              {typedText}
              <span className="ml-1 animate-pulse text-cyan-400">
                _
              </span>
            </p>

          </div>

          {/* Description */}

          <div className="mt-7">

            <p className="text-lg font-medium tracking-tight text-zinc-300 sm:text-xl">
              Cybersecurity • Cloud Security • SOC • DevSecOps
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
              B.Sc. Computer Science student specializing in Cloud Technology
              & Information Security, focused on cybersecurity, SOC operations,
              cloud security and practical security engineering.
            </p>

          </div>

          {/* Buttons */}

          <div className="mt-9 flex flex-wrap gap-3">

            <a
              href="#projects"
              className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] px-6 py-3.5 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-400/[0.12]"
            >

              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative">
                Explore my work
              </span>

              <span className="relative transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </a>

            <a
              href="#contact"
              className="group flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-6 py-3.5 text-sm font-medium text-zinc-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-400/[0.05] hover:text-white"
            >

              Let's connect

              <span className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>

            </a>

            <a
              href="/resume.pdf"
              download="Utkarsh_Vanjari_Resume.pdf"
              className="group flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-6 py-3.5 text-sm font-medium text-cyan-100 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-400/[0.10]"
            >

              Download Resume

              <span className="text-cyan-400 transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>

            </a>

          </div>

          {/* Meta */}

          <div className="mt-12 border-t border-white/[0.07] pt-7">

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">

              <div>

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
                  Location
                </p>

                <p className="mt-2 text-xs text-zinc-400">
                  Mumbai, India
                </p>

              </div>

              <div>

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
                  Focus
                </p>

                <p className="mt-2 text-xs text-zinc-400">
                  Security / Cloud / SOC
                </p>

              </div>

              <div>

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
                  Status
                </p>

                <p className="mt-2 flex items-center gap-2 text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================
            RIGHT — PERSONAL CYBER IDENTITY
        ==================================================== */}

        <div className="relative">

          {/* Main Ambient Glow */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.055] blur-[100px]" />

          {/* Main Identity Container */}

          <div className="relative mx-auto max-w-[500px]">

            {/* Rotating Outer Ring */}

            <div className="pointer-events-none absolute -inset-5 animate-[spin_30s_linear_infinite] rounded-[2.5rem] border border-dashed border-cyan-400/[0.10]" />

            {/* Second Ring */}

            <div className="pointer-events-none absolute -inset-2 rounded-[2.2rem] border border-violet-400/[0.08]" />

            {/* Main Card */}

            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#05070d]/80 shadow-2xl backdrop-blur-2xl">

              {/* Top Bar */}

              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

                <div className="flex items-center gap-3">

                  <div className="flex gap-1.5">

                    <span className="h-2 w-2 rounded-full bg-red-400/60" />

                    <span className="h-2 w-2 rounded-full bg-yellow-400/60" />

                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />

                  </div>

                  <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-zinc-500">
                    identity.profile
                  </span>

                </div>

                <div className="flex items-center gap-2 font-mono text-[8px] text-emerald-400">

                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                  VERIFIED

                </div>

              </div>

              {/* Photo Area */}

              <div className="relative flex items-center justify-center px-8 pb-8 pt-8">

                {/* Photo Glow */}

                <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-cyan-400/[0.07] blur-[70px]" />

                {/* Scanning Ring */}

                <div className="pointer-events-none absolute h-[330px] w-[330px] animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-cyan-400/[0.15]" />

                {/* Second Ring */}

                <div className="pointer-events-none absolute h-[305px] w-[305px] rounded-full border border-white/[0.06]" />

                {/* Photo Frame */}

                <div className="group relative h-[285px] w-[285px] overflow-hidden rounded-full border border-cyan-400/30 bg-[#080b12] p-1 shadow-[0_0_80px_rgba(34,211,238,0.10)]">

                  {/* Image */}

                  <img
                    src="/images/profile/profile.png"
                    alt="Utkarsh Vanjari"
                    className="h-full w-full rounded-full object-cover transition duration-700 group-hover:scale-[1.035]"
                  />

                  {/* Image Overlay */}

                  <div className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-t from-cyan-950/20 via-transparent to-white/[0.04]" />

                  {/* Scan Line */}

                  <div className="pointer-events-none absolute left-0 right-0 top-0 h-px animate-pulse bg-cyan-300/60 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

                </div>

                {/* Corner Markers */}

                <span className="absolute left-10 top-10 h-5 w-5 border-l border-t border-cyan-400/40" />

                <span className="absolute right-10 top-10 h-5 w-5 border-r border-t border-cyan-400/40" />

                <span className="absolute bottom-10 left-10 h-5 w-5 border-b border-l border-cyan-400/40" />

                <span className="absolute bottom-10 right-10 h-5 w-5 border-b border-r border-cyan-400/40" />

              </div>

              {/* Identity Information */}

              <div className="border-t border-white/[0.07] px-6 py-6">

                <div className="flex items-start justify-between gap-5">

                  <div>

                    <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-cyan-400/70">
                      Security Profile
                    </p>

                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">
                      Utkarsh Vanjari
                    </h2>

                    <p className="mt-1 text-xs text-zinc-500">
                      Cybersecurity • Cloud • SOC
                    </p>

                  </div>

                  <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2 text-right">

                    <p className="font-mono text-[7px] uppercase tracking-[0.15em] text-zinc-600">
                      Status
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[9px] text-emerald-400">

                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                      AVAILABLE

                    </p>

                  </div>

                </div>

                {/* Skill Indicators */}

                <div className="mt-6 grid grid-cols-3 gap-2">

                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">

                    <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-zinc-600">
                      Security
                    </p>

                    <p className="mt-2 text-[10px] font-medium text-cyan-300">
                      SOC
                    </p>

                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">

                    <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-zinc-600">
                      Cloud
                    </p>

                    <p className="mt-2 text-[10px] font-medium text-violet-300">
                      AWS / Azure
                    </p>

                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">

                    <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-zinc-600">
                      Approach
                    </p>

                    <p className="mt-2 text-[10px] font-medium text-emerald-300">
                      Learn / Build
                    </p>

                  </div>

                </div>

              </div>

              {/* Bottom Console */}

              <div className="border-t border-white/[0.07] bg-black/20 px-6 py-4">

                <div className="flex items-center justify-between font-mono text-[8px]">

                  <span className="text-zinc-700">
                    ID: UTV-SECURITY
                  </span>

                  <span className="text-cyan-400/60">
                    DEFEND • DETECT • LEARN
                  </span>

                </div>

              </div>

            </div>

            {/* Floating Status Card — Left */}

            <div className="absolute -left-6 top-[28%] hidden rounded-xl border border-white/[0.08] bg-[#070a10]/90 px-4 py-3 shadow-2xl backdrop-blur-xl xl:block">

              <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-zinc-600">
                Network
              </p>

              <p className="mt-1 flex items-center gap-2 font-mono text-[9px] text-emerald-400">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                SECURE

              </p>

            </div>

            {/* Floating Status Card — Right / Threat Level */}

            <div className="absolute -right-6 bottom-[38%] hidden rounded-xl border border-white/[0.08] bg-[#070a10]/90 px-4 py-3 shadow-2xl backdrop-blur-xl xl:block">

              <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-zinc-600">
                Threat Level
              </p>

              <p className="mt-1 font-mono text-[9px] text-emerald-400">
                LOW
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ====================================================== */}

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-zinc-700 transition hover:text-cyan-400 sm:flex"
      >

        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">
          Scroll
        </span>

        <span className="relative h-10 w-px overflow-hidden bg-white/[0.08]">

          <span className="absolute left-0 top-0 h-1/2 w-full animate-pulse bg-gradient-to-b from-cyan-400 to-transparent" />

        </span>

      </a>

    </section>
  );
}