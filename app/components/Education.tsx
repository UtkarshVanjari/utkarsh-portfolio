const education = [
  {
    number: "01",
    period: "Completed • 2025",
    degree: "B.Sc. Computer Science",
    specialization: "Cloud Technology & Information Security",
    institution: "Nagindas Khandalwal University",
    status: "Graduated",
    type: "Undergraduate",
  },
  {
    number: "02",
    period: "Currently Pursuing",
    degree: "Master of Computer Applications (MCA)",
    specialization: "Cyber Security & Forensics",
    institution: "Amity University Noida",
    status: "In Progress",
    type: "Postgraduate",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
    >
      {/* Heading */}
      <div className="mb-16 max-w-3xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-cyan-400">
          Education
        </p>

        <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
          Learning never
          <br />
          <span className="text-zinc-500">
            stops evolving.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
          Building a strong foundation in computer science while progressing
          deeper into cybersecurity, cloud technology and digital forensics.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-[7px] top-2 hidden h-full w-px bg-gradient-to-b from-cyan-400/50 via-white/10 to-transparent md:block" />

        <div className="space-y-6">
          {education.map((item) => (
            <article
              key={item.number}
              className="relative md:pl-16"
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-0 top-8 hidden h-4 w-4 rounded-full border-4 border-[#05070b] md:block ${
                  item.status === "In Progress"
                    ? "bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.5)]"
                    : "bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)]"
                }`}
              />

              {/* Main Card */}
              <div className="group overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] transition duration-500 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.04]">
                {/* Card Header */}
                <div className="border-b border-white/[0.08] p-7 sm:p-9">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      {/* Type + Number */}
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${
                            item.status === "In Progress"
                              ? "border-emerald-400/15 bg-emerald-400/[0.05] text-emerald-300"
                              : "border-cyan-400/15 bg-cyan-400/[0.05] text-cyan-300"
                          }`}
                        >
                          {item.type}
                        </span>

                        <span className="text-xs text-zinc-700">
                          {item.number}
                        </span>
                      </div>

                      {/* Period */}
                      <p className="text-sm font-medium text-cyan-400">
                        {item.period}
                      </p>

                      {/* Degree */}
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        {item.degree}
                      </h3>

                      {/* Specialization */}
                      <p className="mt-3 text-base text-zinc-400">
                        Specialization in{" "}
                        <span className="text-zinc-200">
                          {item.specialization}
                        </span>
                      </p>

                      {/* Institution */}
                      <p className="mt-2 text-sm text-zinc-500">
                        {item.institution}
                      </p>
                    </div>

                    {/* Status */}
                    <div
                      className={`w-fit rounded-full border px-4 py-2 text-xs ${
                        item.status === "In Progress"
                          ? "border-emerald-400/15 bg-emerald-400/[0.05] text-emerald-300"
                          : "border-cyan-400/15 bg-cyan-400/[0.05] text-cyan-300"
                      }`}
                    >
                      {item.status}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex flex-col gap-3 bg-black/20 px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-9">
                  <span className="text-xs text-zinc-600">
                    {item.degree}
                  </span>

                  <span
                    className={`text-xs font-medium ${
                      item.status === "In Progress"
                        ? "text-emerald-400/70"
                        : "text-cyan-400/70"
                    }`}
                  >
                    {item.status === "In Progress"
                      ? "Currently pursuing →"
                      : "Successfully completed →"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Current Academic Focus */}
      <div className="mt-10 rounded-[2rem] border border-emerald-400/10 bg-emerald-400/[0.025] p-7 sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-emerald-400/70">
              Currently Studying
            </p>

            <h3 className="mt-2 text-xl font-semibold text-white">
              MCA — Cyber Security &amp; Forensics
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Amity University Noida
            </p>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Advancing knowledge in cybersecurity, digital forensics and
              security technologies.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] text-lg text-emerald-300">
            ↗
          </div>
        </div>
      </div>
    </section>
  );
}