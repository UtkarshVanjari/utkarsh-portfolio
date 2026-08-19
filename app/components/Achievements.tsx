"use client";

import { useState } from "react";

const achievements = [
  {
    number: "01",
    title: "Letter of Appreciation",
    organization: "Maharashtra Cyber",
    category: "Professional Recognition",
    description:
      "Letter of Appreciation received for contribution and support during my cybersecurity internship.",
    image: "/images/achievements/letter-of-appreciation-1.png",
  },
  {
    number: "02",
    title: "Letter of Appreciation",
    organization: "Maharashtra Cyber",
    category: "Professional Recognition",
    description:
      "A second Letter of Appreciation recognizing my contribution and professional involvement.",
    image: "/images/achievements/letter-of-appreciation-2.png",
  },
  {
    number: "03",
    title: "Letter of Recommendation",
    organization: "Maharashtra Cyber",
    category: "Professional Recognition",
    description:
      "Professional recommendation received for my work, commitment and contribution during the internship.",
    image: "/images/achievements/letter-of-recommendation.png",
  },
  {
    number: "04",
    title: "Six-Month Internship Certificate",
    organization: "Maharashtra Cyber",
    category: "Professional Achievement",
    description:
      "Successfully completed a six-month internship with Maharashtra Cyber.",
    image:
      "/images/achievements/maharashtra-cyber-internship-certificate.png",
  },
  {
    number: "05",
    title: "University Topper Award",
    organization: "Nagindas Khandwala College",
    category: "Academic Achievement",
    description:
      "Recognized for outstanding academic performance and university-level achievement.",
    image: "/images/achievements/university-topper-award.jpeg",
  },
  {
    number: "06",
    title: "Student of the Year Award",
    organization: "Nagindas Khandwala College",
    category: "Academic Recognition",
    description:
      "Recognized for overall excellence, contribution and achievement throughout the academic journey.",
    image: "/images/achievements/student-of-the-year.jpeg",
  },
];

export default function Achievements() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState("");

  return (
    <>
      <section
        id="achievements"
        className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
      >
        {/* Heading */}
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-cyan-400">
              Achievements & Recognition
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
              Recognition earned
              <br />
              <span className="text-zinc-500">
                through consistency.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-zinc-500">
            Professional recognitions, academic achievements and important
            milestones from my academic and cybersecurity journey.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((achievement) => (
            <article
              key={achievement.number}
              className="group overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] transition duration-500 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.04]"
            >
              <div className="p-7 sm:p-8">
                {/* Top */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-cyan-400/70">
                    {achievement.number}
                  </span>

                  <span className="rounded-full border border-cyan-400/15 bg-cyan-400/[0.05] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-cyan-300">
                    {achievement.category}
                  </span>
                </div>

                {/* Image */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(achievement.image);
                    setSelectedTitle(achievement.title);
                  }}
                  className="mt-7 block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-black/30"
                >
                  <div className="flex aspect-[4/3] items-center justify-center">
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                {/* Text */}
                <div className="mt-7">
                  <h3 className="text-2xl font-semibold leading-tight text-white">
                    {achievement.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-cyan-400/80">
                    {achievement.organization}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-zinc-500">
                    {achievement.description}
                  </p>
                </div>

                {/* Bottom */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="text-xs text-zinc-600">
                    Recognition
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImage(achievement.image);
                      setSelectedTitle(achievement.title);
                    }}
                    className="text-xs font-medium text-cyan-400 transition hover:text-cyan-300"
                  >
                    View Full Image ↗
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fullscreen Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-5 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl text-white hover:border-cyan-400/30 hover:text-cyan-300"
          >
            ×
          </button>

          <div
            className="flex max-h-[90vh] max-w-[92vw] flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt={selectedTitle}
              className="max-h-[82vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            />

            <p className="mt-4 text-sm text-zinc-400">
              {selectedTitle}
            </p>
          </div>
        </div>
      )}
    </>
  );
}