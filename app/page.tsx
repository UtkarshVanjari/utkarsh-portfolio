import IntroSequence from "./components/IntroSequence";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import IrisAssistant from "./components/IrisAssistant";

const stats = [
  {
    value: "01+",
    label: "Security Experience",
  },
  {
    value: "10+",
    label: "Certifications",
  },
  {
    value: "05+",
    label: "Projects Built",
  },
  {
    value: "∞",
    label: "Curiosity",
  },
];

export default function Home() {
  return (
    <main
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-transparent text-white selection:bg-violet-500/30"
    >
      {/* =====================================================
          CINEMATIC INTRO SEQUENCE
      ====================================================== */}

      <IntroSequence />

      {/* =====================================================
          PREMIUM ANIMATED BACKGROUND
      ====================================================== */}

      <AnimatedBackground />

      {/* =====================================================
          MAIN WEBSITE CONTENT
      ====================================================== */}

      <div className="relative z-10">

        {/* ===================================================
            NAVBAR
        ==================================================== */}

        <Navbar />

        {/* ===================================================
            HERO
        ==================================================== */}

        <Hero />

        {/* ===================================================
            STATS
        ==================================================== */}

        <section className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl border-y border-white/[0.08] bg-black/[0.12] py-7 backdrop-blur-md sm:grid-cols-4">

            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`relative px-5 py-2 ${
                  index < 3
                    ? "border-white/[0.08] sm:border-r"
                    : ""
                } ${
                  index >= 2
                    ? "border-t border-white/[0.08] sm:border-t-0"
                    : ""
                }`}
              >

                {/* Stat Atmosphere */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.035] via-transparent to-cyan-500/[0.025]" />

                {/* Stat Value */}

                <p className="relative bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                  {stat.value}
                </p>

                {/* Stat Label */}

                <p className="relative mt-1 text-xs text-zinc-500">
                  {stat.label}
                </p>

              </div>
            ))}

          </div>
        </section>

        {/* ===================================================
            ABOUT
        ==================================================== */}

        <About />

        {/* ===================================================
            EXPERIENCE
        ==================================================== */}

        <Experience />

        {/* ===================================================
            PROJECTS
        ==================================================== */}

        <Projects />

        {/* ===================================================
            SKILLS
        ==================================================== */}

        <Skills />

        {/* ===================================================
            EDUCATION
        ==================================================== */}

        <Education />

        {/* ===================================================
            CERTIFICATIONS
        ==================================================== */}

        <Certifications />

        {/* ===================================================
            ACHIEVEMENTS
        ==================================================== */}

        <Achievements />

        {/* ===================================================
            CONTACT
        ==================================================== */}

        <Contact />

      </div>

      {/* =====================================================
          IRIS AI ASSISTANT
          
          Floating AI companion for the entire portfolio.
          Kept outside the main content wrapper so IRIS can
          remain fixed while the visitor scrolls through the
          portfolio.
      ====================================================== */}

      <IrisAssistant />

    </main>
  );
}