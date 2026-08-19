"use client";

import { useState } from "react";

const certifications = [
  {
    number: "01",
    title: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    category: "Artificial Intelligence",
    date: "August 11, 2026",
    image: "/images/certificates/oracle-agentic-ai-foundations-associate.jpg",
  },
  {
    number: "02",
    title: "Oracle Cloud Infrastructure for Sunbird Ed Specialty",
    issuer: "Oracle",
    category: "Cloud Technology",
    date: "August 12, 2026",
    image:
      "/images/certificates/oracle-cloud-infrastructure-sunbird-specialty.jpg",
  },
  {
    number: "03",
    title: "Deloitte Cyber Job Simulation",
    issuer: "Deloitte",
    category: "Cyber Security",
    date: "August 1, 2025",
    image: "/images/certificates/deloitte-cyber-job-simulation.jpg",
  },
  {
    number: "04",
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    category: "Software Engineering",
    date: "June 29, 2026",
    image:
      "/images/certificates/jpmorgan-software-engineering-job-simulation.jpg",
  },
];

const badges = [
  {
    number: "01",
    title: "Oracle Certified Specialty",
    subtitle: "Oracle Cloud Infrastructure for Sunbird Ed",
    category: "Cloud Technology",
    image: "/images/badges/oracle-sunbird-specialty.jpg",
  },
  {
    number: "02",
    title: "Oracle Certified Foundations Associate",
    subtitle: "Agentic AI",
    category: "Artificial Intelligence",
    image: "/images/badges/oracle-agentic-ai.jpg",
  },
  {
    number: "03",
    title: "Oracle Certified Foundations Associate",
    subtitle: "Oracle Cloud Data Management",
    category: "Cloud Technology",
    image: "/images/badges/oracle-cloud-data-management.jpg",
  },
  {
    number: "04",
    title: "Oracle Certified Foundations Associate",
    subtitle: "Oracle Cloud Infrastructure",
    category: "Cloud Technology",
    image: "/images/badges/oracle-cloud-infrastructure.jpg",
  },
];

export default function Certifications() {
  const [showBadges, setShowBadges] = useState(false);

  const [selectedBadge, setSelectedBadge] = useState<{
    title: string;
    subtitle: string;
    image: string;
  } | null>(null);

  return (
    <>
      <section
        id="certifications"
        className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
      >
        {/* HEADER */}
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-cyan-400">
              {showBadges ? "Professional Badges" : "Certifications"}
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
              {showBadges ? (
                <>
                  Digital
                  <br />
                  <span className="text-zinc-500">credentials.</span>
                </>
              ) : (
                <>
                  Proof of
                  <br />
                  <span className="text-zinc-500">
                    continuous learning.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-md text-sm leading-7 text-zinc-500">
              {showBadges
                ? "Digital credentials earned through Oracle certification and specialization programs."
                : "Professional certifications, job simulations and credentials earned across cybersecurity, cloud, artificial intelligence and software engineering."}
            </p>

            {/* Toggle */}
            <div className="flex rounded-full border border-white/[0.08] bg-white/[0.025] p-1">
              <button
                type="button"
                onClick={() => setShowBadges(false)}
                className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                  !showBadges
                    ? "bg-white text-black"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                Certifications
              </button>

              <button
                type="button"
                onClick={() => setShowBadges(true)}
                className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                  showBadges
                    ? "bg-cyan-400 text-black"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                Professional Badges
              </button>
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS */}
        {!showBadges && (
          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert) => (
              <article
                key={cert.number}
                className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] transition duration-500 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.04]"
              >
                {/* Glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-cyan-400/[0.06] blur-[70px] transition duration-500 group-hover:bg-cyan-400/[0.1]" />

                {/* Top */}
                <div className="relative flex items-center justify-between px-7 pt-7 sm:px-8 sm:pt-8">
                  <span className="text-sm font-medium text-cyan-400/70">
                    {cert.number}
                  </span>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-cyan-300">
                    Verified
                  </span>
                </div>

                {/* Certificate Image */}
                <div className="relative mx-7 mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-black/30 sm:mx-8">
                  <div className="flex aspect-[16/10] items-center justify-center">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="relative p-7 sm:p-8">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-400/70">
                    {cert.category}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold leading-7 text-white sm:text-2xl">
                    {cert.title}
                  </h3>

                  <div className="mt-6 flex items-end justify-between border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        {cert.issuer}
                      </p>

                      <p className="mt-1 text-[11px] text-zinc-600">
                        {cert.date}
                      </p>
                    </div>

                    <span className="text-xs font-medium text-cyan-400/70">
                      Certified ↗
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* BADGES */}
        {showBadges && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((badge) => (
              <button
                key={badge.number}
                type="button"
                onClick={() => setSelectedBadge(badge)}
                className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-6 text-left transition duration-500 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.04]"
              >
                {/* Glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/[0.06] blur-[60px] transition group-hover:bg-cyan-400/[0.12]" />

                {/* Number */}
                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-medium text-cyan-400/70">
                    {badge.number}
                  </span>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-2.5 py-1 text-[9px] uppercase tracking-[0.15em] text-cyan-300">
                    Badge
                  </span>
                </div>

                {/* Badge Image */}
                <div className="relative mt-6 flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <img
                    src={badge.image}
                    alt={`${badge.title} - ${badge.subtitle}`}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Badge Details */}
                <div className="relative mt-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-cyan-400/70">
                    {badge.category}
                  </p>

                  <h3 className="mt-3 text-base font-semibold leading-6 text-white">
                    {badge.title}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-zinc-500">
                    {badge.subtitle}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="text-xs text-zinc-500">
                      Oracle
                    </span>

                    <span className="text-xs font-medium text-cyan-400/70 transition group-hover:translate-x-1">
                      View Badge ↗
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* BOTTOM */}
        <div className="mt-10 rounded-[2rem] border border-cyan-400/10 bg-cyan-400/[0.025] p-7 sm:p-9">
          <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-400/70">
            Learning Mindset
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            Learn → Build → Secure → Repeat
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Continuously expanding my knowledge through certifications,
            professional badges, hands-on projects and practical security
            experimentation.
          </p>
        </div>
      </section>

      {/* BADGE MODAL */}
      {selectedBadge && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[#090c12] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-zinc-400 transition hover:border-cyan-400/30 hover:text-white"
            >
              ×
            </button>

            <div className="pr-12">
              <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-400">
                Professional Badge
              </p>

              <h3 className="mt-2 text-xl font-semibold leading-7 text-white sm:text-2xl">
                {selectedBadge.title}
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                {selectedBadge.subtitle}
              </p>
            </div>

            {/* Large Badge */}
            <div className="mt-7 flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-black/30 p-8">
              <img
                src={selectedBadge.image}
                alt={selectedBadge.title}
                className="max-h-[430px] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}