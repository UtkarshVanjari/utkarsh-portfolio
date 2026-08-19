"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Stage =
  | "start"
  | "boot"
  | "network"
  | "access"
  | "identity"
  | "joke"
  | "welcome";

const logs = [
  "INITIALIZING UTKARSH.V",
  "SCANNING NETWORK INTERFACES",
  "FIREWALL DETECTED",
  "BYPASSING FIREWALL",
  "SECURITY POLICY BYPASS",
  "ACCESS CONTROL OVERRIDE",
  "ENCRYPTION LAYER BYPASS",
  "ESTABLISHING SECURE CHANNEL",
  "ROUTING NETWORK PACKETS",
  "IDENTITY VERIFICATION",
];

const locations = [
  { name: "NEW YORK", x: 10.5, y: 40 },
  { name: "LONDON", x: 43.8, y: 30 },
  { name: "DUBAI", x: 55.5, y: 45 },
  { name: "MUMBAI", x: 61.8, y: 54, main: true },
  { name: "SINGAPORE", x: 75.5, y: 63 },
  { name: "TOKYO", x: 89.5, y: 38 },
  { name: "SYDNEY", x: 91, y: 77 },
  { name: "SAO PAULO", x: 29, y: 70 },
];

function createNodes() {
  return Array.from({ length: 90 }, (_, i) => {
    const x =
      5 +
      ((i * 37 + Math.sin(i * 2.1) * 18) % 90);

    const y =
      12 +
      ((i * 19 + Math.cos(i * 1.7) * 15) % 75);

    return {
      id: i,
      x: Math.max(4, Math.min(96, x)),
      y: Math.max(8, Math.min(91, y)),
    };
  });
}

export default function IntroSequence() {
  const [stage, setStage] = useState<Stage>("start");
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [packets, setPackets] = useState(0);
  const [finished, setFinished] = useState(false);
  const [locationFound, setLocationFound] = useState(false);

  const audioContext = useRef<AudioContext | null>(null);

  const nodes = useMemo(() => createNodes(), []);

  /* =====================================================
     SOUND
  ====================================================== */

  const beep = (
    frequency = 700,
    duration = 0.06,
    volume = 0.035
  ) => {
    try {
      if (!audioContext.current) {
        audioContext.current = new AudioContext();
      }

      const ctx = audioContext.current;

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "square";
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(volume, ctx.currentTime);

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + duration
      );

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Audio optional.
    }
  };

  const hackingSequence = () => {
    beep(420, 0.05);
    setTimeout(() => beep(650, 0.05), 100);
    setTimeout(() => beep(820, 0.07), 200);
  };

  /* =====================================================
     START
  ====================================================== */

  const start = () => {
    hackingSequence();

    setProgress(0);
    setLogIndex(0);
    setSeconds(0);
    setPackets(0);
    setLocationFound(false);
    setFinished(false);

    setStage("boot");
  };

  /* =====================================================
     TIMER
  ====================================================== */

  useEffect(() => {
    if (stage === "start" || stage === "welcome") return;

    const timer = setInterval(() => {
      setSeconds((value) => value + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [stage]);

  /* =====================================================
     DASHBOARD PROGRESS
  ====================================================== */

  useEffect(() => {
    if (stage !== "boot") return;

    const timer = setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          clearInterval(timer);
          return 100;
        }

        return value + 1.5;
      });
    }, 70);

    return () => clearInterval(timer);
  }, [stage]);

  /* =====================================================
     DASHBOARD TERMINAL
  ====================================================== */

  useEffect(() => {
    if (stage !== "boot") return;

    const timer = setInterval(() => {
      setLogIndex((value) => {
        if (value >= logs.length - 1) {
          clearInterval(timer);
          return value;
        }

        beep(560, 0.025, 0.018);

        return value + 1;
      });
    }, 650);

    return () => clearInterval(timer);
  }, [stage]);

  /* =====================================================
     DASHBOARD -> MAP
  ====================================================== */

  useEffect(() => {
    if (stage !== "boot" || progress < 100) return;

    const timer = setTimeout(() => {
      beep(900, 0.1);
      setStage("network");
    }, 1200);

    return () => clearTimeout(timer);
  }, [stage, progress]);

  /* =====================================================
     NETWORK PACKETS
  ====================================================== */

  useEffect(() => {
    if (stage !== "network") return;

    const timer = setInterval(() => {
      setPackets(
        (value) =>
          value + Math.floor(Math.random() * 8) + 1
      );
    }, 180);

    return () => clearInterval(timer);
  }, [stage]);

  /* =====================================================
     LOCATION SEARCH
  ====================================================== */

  useEffect(() => {
    if (stage !== "network") return;

    const timer = setTimeout(() => {
      beep(780, 0.06, 0.025);

      setTimeout(() => {
        beep(1050, 0.08, 0.035);
        setLocationFound(true);
      }, 180);
    }, 3600);

    return () => clearTimeout(timer);
  }, [stage]);

  /* =====================================================
     LOCATION -> ACCESS
  ====================================================== */

  useEffect(() => {
    if (stage !== "network" || !locationFound) return;

    const timer = setTimeout(() => {
      beep(1100, 0.08);
      beep(1300, 0.08);

      setStage("access");
    }, 3500);

    return () => clearTimeout(timer);
  }, [stage, locationFound]);

  /* =====================================================
     ACCESS -> IDENTITY
  ====================================================== */

  useEffect(() => {
    if (stage !== "access") return;

    const timer = setTimeout(() => {
      setStage("identity");
    }, 2300);

    return () => clearTimeout(timer);
  }, [stage]);

  /* =====================================================
     IDENTITY -> JOKE
  ====================================================== */

  useEffect(() => {
    if (stage !== "identity") return;

    const timer = setTimeout(() => {
      hackingSequence();
      setStage("joke");
    }, 2600);

    return () => clearTimeout(timer);
  }, [stage]);

  /* =====================================================
     JOKE -> WELCOME
  ====================================================== */

  useEffect(() => {
    if (stage !== "joke") return;

    const timer = setTimeout(() => {
      setStage("welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, [stage]);

  /* =====================================================
     WELCOME -> WEBSITE
  ====================================================== */

  useEffect(() => {
    if (stage !== "welcome") return;

    const timer = setTimeout(() => {
      setFinished(true);
    }, 3800);

    return () => clearTimeout(timer);
  }, [stage]);

  /* =====================================================
     KEYBOARD
  ====================================================== */

  useEffect(() => {
    if (stage !== "start") return;

    const handler = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        start();
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [stage]);

  if (finished) {
    return null;
  }

  /* =====================================================
     START SCREEN
  ====================================================== */

  if (stage === "start") {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#020617] font-mono text-white">

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.45) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.06] blur-[140px]" />

        <div className="pointer-events-none absolute left-[20%] top-[25%] h-[350px] w-[350px] rounded-full bg-violet-500/[0.05] blur-[120px]" />

        <button
          onClick={start}
          className="group relative text-center transition-transform duration-700 hover:scale-[1.02]"
        >
          <p className="text-[9px] tracking-[0.45em] text-zinc-600">
            UTKARSH.V // PRIVATE SYSTEM
          </p>

          <h1 className="mt-8 text-4xl font-semibold tracking-[-0.06em] sm:text-7xl">
            CLICK TO{" "}
            <span className="text-cyan-300 transition group-hover:text-white">
              INITIALIZE
            </span>
          </h1>

          <div className="mx-auto mt-10 h-px w-24 bg-cyan-400/50 transition-all duration-700 group-hover:w-48" />

          <p className="mt-6 text-[9px] tracking-[0.35em] text-zinc-700">
            ENTER / SPACE
          </p>

          <div className="mt-10 flex justify-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

            <span className="text-[8px] tracking-[0.25em] text-zinc-600">
              CONNECTION READY
            </span>
          </div>
        </button>
      </div>
    );
  }

  /* =====================================================
     GLOBAL INTRO
  ====================================================== */

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-[#020617] font-mono text-cyan-300">

      {/* BACKGROUND */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.35) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="pointer-events-none absolute left-[15%] top-[20%] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.035] blur-[130px]" />

      <div className="pointer-events-none absolute right-[10%] top-[30%] h-[500px] w-[500px] rounded-full bg-violet-500/[0.045] blur-[140px]" />

      <div className="pointer-events-none absolute bottom-[-150px] left-[35%] h-[450px] w-[600px] rounded-full bg-blue-500/[0.035] blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 4px, rgba(34,211,238,.7) 5px)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#020617_100%)]" />

      {/* HEADER */}

      <header className="absolute left-0 right-0 top-0 z-[100] flex items-center justify-between border-b border-cyan-400/10 px-5 py-4 sm:px-8">

        <span className="text-[8px] tracking-[0.3em] text-cyan-300/70">
          UTKARSH.V // SYSTEM
        </span>

        <span className="hidden text-[8px] tracking-[0.25em] text-zinc-600 sm:block">
          GLOBAL NETWORK / LIVE ROUTING
        </span>

        <div className="text-[8px] text-zinc-600">
          TIME{" "}
          <span className="text-cyan-300/80">
            00:{String(seconds).padStart(2, "0")}
          </span>
        </div>

      </header>

      {/* =====================================================
          BIG CYBER DASHBOARD
      ====================================================== */}

      {stage === "boot" && (
        <div className="relative flex min-h-screen items-center justify-center px-5 pt-16">

          <div className="w-full max-w-[1400px]">

            {/* DASHBOARD HEADER */}

            <div className="mb-5 flex items-end justify-between">

              <div>
                <p className="text-[9px] tracking-[0.4em] text-cyan-300/50">
                  UTKARSH.V // SECURITY OPERATIONS
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  SYSTEM INITIALIZATION
                </h2>
              </div>

              <div className="hidden text-right sm:block">
                <p className="text-[7px] tracking-[0.25em] text-zinc-600">
                  SYSTEM STATUS
                </p>

                <p className="mt-1 text-[9px] tracking-[0.2em] text-cyan-300">
                  ONLINE
                </p>
              </div>

            </div>

            {/* MAIN DASHBOARD */}

            <div className="grid min-h-[570px] overflow-hidden rounded-[1.5rem] border border-cyan-400/10 bg-[#030914]/80 shadow-[0_30px_120px_rgba(0,0,0,.55)] backdrop-blur-xl lg:grid-cols-[.75fr_1.5fr_.65fr]">

              {/* LEFT TERMINAL */}

              <div className="border-b border-cyan-400/10 p-6 lg:border-b-0 lg:border-r sm:p-8">

                <div className="mb-7 flex items-center justify-between border-b border-white/[0.06] pb-4">

                  <span className="text-[8px] tracking-[0.25em] text-zinc-500">
                    SECURITY TERMINAL
                  </span>

                  <span className="flex items-center gap-2 text-[7px] text-cyan-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                    LIVE
                  </span>

                </div>

                <div className="space-y-4">

                  {logs.slice(0, logIndex + 1).map(
                    (line, index) => (
                      <div
                        key={line}
                        className={`text-[8px] leading-4 ${
                          index === logIndex
                            ? "text-cyan-300"
                            : "text-zinc-700"
                        }`}
                      >

                        <span className="mr-2 text-zinc-800">
                          [{String(index + 1).padStart(2, "0")}]
                        </span>

                        &gt; {line}

                        {line.includes("BYPASS") && (
                          <span className="ml-2 text-orange-300/70">
                            [OK]
                          </span>
                        )}

                        {line.includes("OVERRIDE") && (
                          <span className="ml-2 text-cyan-300">
                            [GRANTED]
                          </span>
                        )}

                        {index === logIndex && (
                          <span className="ml-1 animate-pulse">
                            _
                          </span>
                        )}

                      </div>
                    )
                  )}

                </div>

                {/* PROGRESS */}

                <div className="mt-10">

                  <div className="mb-2 flex justify-between text-[7px] tracking-[0.2em] text-zinc-600">

                    <span>
                      INITIALIZATION
                    </span>

                    <span>
                      {Math.floor(progress)}%
                    </span>

                  </div>

                  <div className="h-[3px] overflow-hidden rounded-full bg-white/[0.06]">

                    <div
                      className="h-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.9)] transition-all duration-200"
                      style={{
                        width: `${progress}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

              {/* CENTER SYSTEM CORE */}

              <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden border-b border-cyan-400/10 p-6 lg:border-b-0 lg:border-r">

                <div className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.5) 1px, transparent 1px)",
                    backgroundSize: "45px 45px",
                  }}
                />

                {/* CORE GLOW */}

                <div className="absolute h-[380px] w-[380px] rounded-full bg-cyan-400/[0.035] blur-[100px]" />

                {/* CORE */}

                <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-300/10">

                  <div className="absolute inset-6 rounded-full border border-cyan-300/10" />

                  <div className="absolute inset-12 rounded-full border border-violet-300/10" />

                  <div className="absolute inset-20 rounded-full bg-cyan-400/[0.04] shadow-[0_0_80px_rgba(34,211,238,.15)]" />

                  <div className="absolute h-24 w-24 animate-pulse rounded-full bg-cyan-400/[0.05] blur-xl" />

                  <div className="relative text-center">

                    <p className="text-[7px] tracking-[0.35em] text-zinc-600">
                      SYSTEM
                    </p>

                    <p className="mt-2 text-2xl font-semibold tracking-[0.12em] text-cyan-300">
                      ONLINE
                    </p>

                    <p className="mt-2 text-[6px] tracking-[0.3em] text-zinc-700">
                      SECURE CORE
                    </p>

                  </div>

                </div>

                {/* ORBIT DOTS */}

                <span className="absolute left-[25%] top-[32%] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,.8)]" />

                <span className="absolute right-[24%] top-[38%] h-1 w-1 animate-pulse rounded-full bg-violet-300" />

                <span className="absolute bottom-[28%] left-[31%] h-1 w-1 animate-pulse rounded-full bg-blue-300" />

                <span className="absolute bottom-[24%] right-[30%] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />

              </div>

              {/* RIGHT SYSTEM STATS */}

              <div className="p-6 sm:p-8">

                <p className="text-[8px] tracking-[0.25em] text-zinc-500">
                  SYSTEM TELEMETRY
                </p>

                <div className="mt-8 space-y-7">

                  <div>
                    <p className="text-[7px] text-zinc-700">
                      NETWORK
                    </p>

                    <p className="mt-1 text-xl text-cyan-300">
                      SECURE
                    </p>
                  </div>

                  <div>
                    <p className="text-[7px] text-zinc-700">
                      FIREWALL
                    </p>

                    <p className="mt-1 text-xl text-cyan-300">
                      BYPASSED
                    </p>
                  </div>

                  <div>
                    <p className="text-[7px] text-zinc-700">
                      ENCRYPTION
                    </p>

                    <p className="mt-1 text-xl text-violet-300">
                      AES-256
                    </p>
                  </div>

                  <div>
                    <p className="text-[7px] text-zinc-700">
                      PROTOCOL
                    </p>

                    <p className="mt-1 text-xl text-blue-300">
                      TLS 1.3
                    </p>
                  </div>

                </div>

                <div className="mt-10 border-t border-white/[0.05] pt-6">

                  <p className="text-[7px] tracking-[0.2em] text-zinc-700">
                    SYSTEM MESSAGE
                  </p>

                  <p className="mt-3 text-[8px] leading-5 text-zinc-600">
                    Establishing secure
                    communication channel...
                  </p>

                </div>

              </div>

            </div>

            {/* DASHBOARD FOOTER */}

            <div className="mt-4 flex justify-between text-[7px] tracking-[0.2em] text-zinc-700">

              <span>
                INITIALIZING SECURITY ENVIRONMENT
              </span>

              <span>
                UTKARSH.V
              </span>

            </div>

          </div>
        </div>
      )}

      {/* =====================================================
          NETWORK MAP
      ====================================================== */}

      {stage === "network" && (
        <div className="relative flex min-h-screen items-center justify-center px-3 pt-14 sm:px-6">

          <div className="absolute left-5 top-20 z-30 text-[8px] tracking-[0.25em] text-zinc-600">
            GLOBAL NETWORK / ACTIVE ROUTING
          </div>

          <div className="absolute right-5 top-20 z-30 text-right text-[8px] leading-5 text-zinc-600">

            NODES{" "}
            <span className="text-cyan-300">
              090
            </span>

            <br />

            PACKETS{" "}
            <span className="text-cyan-300">
              {String(packets).padStart(6, "0")}
            </span>

            <br />

            ROUTES{" "}
            <span className="text-violet-300">
              024
            </span>

            <br />

            LATENCY{" "}
            <span className="text-cyan-300">
              23ms
            </span>

          </div>

          {/* MAP */}

          <div className="relative aspect-[1.78] w-full max-w-[1500px] overflow-hidden rounded-[1.5rem] border border-cyan-400/10 bg-[#020817] shadow-[0_0_100px_rgba(34,211,238,.04)]">

            {/* ONLY MAP LAYER ZOOMS */}

            <div
              className="absolute inset-0"
              style={{
                transformOrigin: "61.8% 54%",
                transform: locationFound
                  ? "translate3d(0,0,0) scale(2.05)"
                  : "translate3d(0,0,0) scale(1)",
                transition:
                  "transform 3200ms cubic-bezier(0.16, 1, 0.3, 1)",
                willChange: "transform",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >

              <img
                src="/world-map.svg"
                alt="Global network map"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover opacity-65"
                style={{
                  filter:
                    "brightness(.38) contrast(1.35) saturate(1.7) hue-rotate(165deg)",
                  transform: "translate3d(0,0,0)",
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_52%,rgba(34,211,238,.14),transparent_38%),radial-gradient(ellipse_at_72%_45%,rgba(167,139,250,.10),transparent_35%),radial-gradient(ellipse_at_35%_55%,rgba(59,130,246,.08),transparent_40%)]" />

              <div className="pointer-events-none absolute inset-0 bg-[#061426]/25 mix-blend-color" />

              <div
                className="pointer-events-none absolute inset-0 opacity-[0.055]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(34,211,238,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.45) 1px, transparent 1px)",
                  backgroundSize: "45px 45px",
                }}
              />

              {/* NODES */}

              {nodes.map((node) => (
                <span
                  key={node.id}
                  className={`absolute h-1 w-1 rounded-full ${
                    node.id % 3 === 0
                      ? "bg-violet-400/75 shadow-[0_0_8px_rgba(167,139,250,.75)]"
                      : "bg-cyan-300/70 shadow-[0_0_8px_rgba(34,211,238,.65)]"
                  }`}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    animation: `pulse ${
                      1.2 + (node.id % 5) * 0.25
                    }s infinite`,
                  }}
                />
              ))}

              {/* ROUTES */}

              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >

                {locations.map((location, index) => {

                  if (location.main) return null;

                  const midX =
                    (61.8 + location.x) / 2;

                  const curve =
                    location.y < 54 ? -12 : 12;

                  const midY =
                    (54 + location.y) / 2 + curve;

                  const path = `
                    M 61.8 54
                    Q ${midX} ${midY}
                    ${location.x} ${location.y}
                  `;

                  const routeColor =
                    index % 3 === 0
                      ? "#a78bfa"
                      : index % 2 === 0
                      ? "#38bdf8"
                      : "#22d3ee";

                  return (
                    <g key={location.name}>

                      <path
                        d={path}
                        fill="none"
                        stroke={routeColor}
                        strokeWidth="1"
                        strokeOpacity=".035"
                      />

                      <path
                        d={path}
                        fill="none"
                        stroke={routeColor}
                        strokeWidth=".32"
                        strokeOpacity=".48"
                        strokeDasharray="1.2 1.8"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="30"
                          to="0"
                          dur={`${1.8 + index * 0.2}s`}
                          repeatCount="indefinite"
                        />
                      </path>

                      <circle
                        r=".75"
                        fill="#ffffff"
                        style={{
                          filter: `drop-shadow(0 0 4px ${routeColor})`,
                        }}
                      >
                        <animateMotion
                          dur={`${1.8 + index * 0.35}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>

                      <circle
                        r=".4"
                        fill={routeColor}
                      >
                        <animateMotion
                          dur={`${2.5 + index * 0.25}s`}
                          begin={`${index * 0.22}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>

                    </g>
                  );
                })}

                {/* NETWORK CONNECTIONS */}

                {nodes.slice(0, 50).map((node, index) => {

                  const next =
                    nodes[(index + 1) % 50];

                  return (
                    <line
                      key={`network-${index}`}
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={
                        index % 3 === 0
                          ? "#a78bfa"
                          : "#22d3ee"
                      }
                      strokeOpacity=".075"
                      strokeWidth=".14"
                    />
                  );
                })}

                {/* MUMBAI */}

                <circle
                  cx="61.8"
                  cy="54"
                  r="2.2"
                  fill="#22d3ee"
                  style={{
                    filter:
                      "drop-shadow(0 0 7px rgba(34,211,238,.95))",
                  }}
                />

                <circle
                  cx="61.8"
                  cy="54"
                  r="5"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth=".25"
                >
                  <animate
                    attributeName="r"
                    values="3;13;3"
                    dur="2.1s"
                    repeatCount="indefinite"
                  />

                  <animate
                    attributeName="opacity"
                    values=".8;0;.8"
                    dur="2.1s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle
                  cx="61.8"
                  cy="54"
                  r="8"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth=".12"
                  strokeOpacity=".45"
                >
                  <animate
                    attributeName="r"
                    values="6;16;6"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />

                  <animate
                    attributeName="opacity"
                    values=".4;0;.4"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* TARGET LOCK */}

                {locationFound && (
                  <>
                    <circle
                      cx="61.8"
                      cy="54"
                      r="3"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth=".45"
                    />

                    <circle
                      cx="61.8"
                      cy="54"
                      r="5"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth=".35"
                    />

                    <circle
                      cx="61.8"
                      cy="54"
                      r="9"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth=".2"
                    />

                    <circle
                      cx="61.8"
                      cy="54"
                      r="13"
                      fill="none"
                      stroke="#a78bfa"
                      strokeWidth=".12"
                    />
                  </>
                )}

              </svg>

              {/* CITY LABELS */}

              {locations.map((location) => (
                <div
                  key={location.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${location.x}%`,
                    top: `${location.y}%`,
                  }}
                >

                  <span
                    className={`block rounded-full ${
                      location.main
                        ? "h-3.5 w-3.5 bg-cyan-300 shadow-[0_0_35px_rgba(34,211,238,.95)]"
                        : "h-1.5 w-1.5 bg-violet-300 shadow-[0_0_10px_rgba(167,139,250,.8)]"
                    }`}
                  />

                  <span
                    className={`absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[6px] tracking-[0.18em] ${
                      location.main
                        ? "text-cyan-300"
                        : "text-zinc-500"
                    }`}
                  >
                    {location.name}
                  </span>

                </div>
              ))}

            </div>

            {/* TARGET OVERLAY */}

            <div
              className={`pointer-events-none absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ${
                locationFound
                  ? "scale-100 opacity-100"
                  : "scale-90 opacity-0"
              }`}
            >

              <div className="flex flex-col items-center">

                <div className="relative flex h-20 w-20 items-center justify-center">

                  <div className="absolute inset-0 rounded-full border border-cyan-300/30 animate-ping" />

                  <div className="absolute inset-3 rounded-full border border-cyan-300/50" />

                  <div className="h-3 w-3 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,.95)]" />

                </div>

                <div className="mt-3 whitespace-nowrap border border-cyan-300/20 bg-[#020817]/85 px-5 py-3 text-center backdrop-blur-md">

                  <p className="text-[7px] tracking-[0.35em] text-cyan-300/60">
                    TARGET LOCATION IDENTIFIED
                  </p>

                  <p className="mt-1 text-[11px] font-semibold tracking-[0.25em] text-white">
                    MUMBAI, INDIA
                  </p>

                  <p className="mt-1 text-[6px] tracking-[0.2em] text-cyan-300">
                    LOCATION LOCKED
                  </p>

                </div>

              </div>

            </div>

            {/* MAP HUD */}

            <div className="absolute left-5 top-5 z-50 space-y-1 text-[7px] leading-4">

              <p className="text-cyan-300/65">
                &gt; GLOBAL ROUTING ACTIVE
              </p>

              <p className="text-zinc-600">
                &gt; ENCRYPTED TRAFFIC DETECTED
              </p>

              <p className="text-blue-300/60">
                &gt; PACKET STREAM ESTABLISHED
              </p>

              <p
                className={
                  locationFound
                    ? "text-cyan-300"
                    : "text-violet-300/60"
                }
              >
                &gt;{" "}
                {locationFound
                  ? "TARGET LOCATION LOCKED"
                  : "ORIGIN NODE: MUMBAI"}
              </p>

            </div>

            {/* BOTTOM LEFT */}

            <div className="absolute bottom-5 left-5 z-50 border border-cyan-400/15 bg-[#020817]/80 px-5 py-4 backdrop-blur-md">

              <p className="text-[9px] tracking-[0.2em] text-cyan-300">
                MUMBAI / ORIGIN NODE
              </p>

              <p className="mt-2 text-[7px] text-zinc-600">
                GLOBAL ROUTING ACTIVE
              </p>

              <p className="mt-1 text-[7px] text-zinc-600">
                ENCRYPTION: AES-256
              </p>

            </div>

            {/* BOTTOM RIGHT */}

            <div className="absolute bottom-5 right-5 z-50 hidden border border-violet-400/15 bg-[#020817]/80 px-5 py-4 text-right backdrop-blur-md sm:block">

              <p className="text-[8px] text-violet-300">
                SYSTEM LOG
              </p>

              <p className="mt-2 text-[7px] text-zinc-600">
                &gt;&gt; ALL SYSTEMS OPERATIONAL
              </p>

              <p className="text-[7px] text-zinc-600">
                &gt;&gt; CONNECTION STABLE
              </p>

              <p className="text-[7px] text-zinc-600">
                &gt;&gt; DATA FLOW ENCRYPTED
              </p>

            </div>

          </div>
        </div>
      )}

      {/* =====================================================
          ACCESS
      ====================================================== */}

      {stage === "access" && (
        <div className="flex min-h-screen items-center justify-center px-6 text-center">

          <div>

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/[0.04] shadow-[0_0_70px_rgba(34,211,238,.12)]">

              <span className="text-3xl text-cyan-300">
                ✓
              </span>

            </div>

            <p className="mt-8 text-[9px] tracking-[0.4em] text-zinc-600">
              SECURITY LAYERS BYPASSED
            </p>

            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-8xl">

              ACCESS{" "}

              <span className="text-cyan-300">
                GRANTED
              </span>

            </h2>

          </div>

        </div>
      )}

      {/* =====================================================
          IDENTITY
      ====================================================== */}

      {stage === "identity" && (
        <div className="flex min-h-screen items-center justify-center px-6 text-center">

          <div>

            <p className="text-[9px] tracking-[0.4em] text-zinc-600">
              IDENTITY FOUND
            </p>

            <h2 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-8xl">

              I AM

              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                UTKARSH VANJARI
              </span>

            </h2>

            <p className="mt-8 text-[9px] tracking-[0.3em] text-zinc-700">
              CYBERSECURITY / CLOUD / SOC
            </p>

          </div>

        </div>
      )}

      {/* =====================================================
          I HACKED YOUR PC
      ====================================================== */}

      {stage === "joke" && (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 text-center">

          <div className="pointer-events-none absolute inset-0 animate-hack-flash bg-red-500/[0.08]" />

          <div className="pointer-events-none absolute inset-0 opacity-20">

            <div className="absolute left-0 right-0 top-[28%] h-px bg-red-500" />

            <div className="absolute left-0 right-0 top-[48%] h-px bg-red-500" />

            <div className="absolute left-0 right-0 top-[72%] h-px bg-red-500" />

          </div>

          <div className="absolute left-6 top-6 h-10 w-10 border-l-2 border-t-2 border-red-500/70" />

          <div className="absolute right-6 top-6 h-10 w-10 border-r-2 border-t-2 border-red-500/70" />

          <div className="absolute bottom-6 left-6 h-10 w-10 border-b-2 border-l-2 border-red-500/70" />

          <div className="absolute bottom-6 right-6 h-10 w-10 border-b-2 border-r-2 border-red-500/70" />

          <div className="relative z-10">

            <p className="animate-pulse text-[10px] font-bold tracking-[0.55em] text-red-500 sm:text-xs">
              ⚠ CRITICAL SECURITY ALERT ⚠
            </p>

            <div className="mx-auto mt-8 h-px w-32 bg-red-500 shadow-[0_0_20px_rgba(239,68,68,.9)]" />

            <h2 className="mt-10 text-6xl font-black uppercase leading-[0.85] tracking-[-0.08em] text-white sm:text-8xl lg:text-[9rem]">

              I HACKED

              <br />

              <span className="animate-pulse text-red-500 [text-shadow:0_0_35px_rgba(239,68,68,.8)]">
                YOUR PC.
              </span>

            </h2>

            <div className="mx-auto mt-12 flex w-fit items-center gap-3 border border-red-500/30 bg-red-500/[0.06] px-6 py-3">

              <span className="h-2 w-2 animate-ping rounded-full bg-red-500" />

              <span className="text-[9px] font-bold tracking-[0.3em] text-red-400">
                SYSTEM COMPROMISED
              </span>

              <span className="h-2 w-2 animate-ping rounded-full bg-red-500 [animation-delay:300ms]" />

            </div>

            <p className="mt-7 text-[8px] tracking-[0.35em] text-zinc-700">
              UNAUTHORIZED ACCESS DETECTED // CONNECTION ESTABLISHED
            </p>

          </div>

        </div>
      )}

      {/* =====================================================
          WELCOME
      ====================================================== */}

      {stage === "welcome" && (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-6 text-center">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.06] blur-[150px]" />

          <div className="pointer-events-none absolute left-[20%] top-[20%] h-[350px] w-[350px] rounded-full bg-violet-500/[0.04] blur-[120px]" />

          <div className="relative z-10">

            {/* SMALLER JUST KIDDING */}

            <p className="text-sm font-medium tracking-[0.4em] text-zinc-500 sm:text-lg">
              JUST KIDDING.
            </p>

            <div className="mx-auto mt-6 h-24 w-24 overflow-hidden rounded-full border border-cyan-400/30 shadow-[0_0_60px_rgba(34,211,238,.15)] sm:h-28 sm:w-28">

              <img
                src="/images/profile/profile.png"
                alt="Utkarsh Vanjari"
                className="h-full w-full object-cover"
              />

            </div>

            <h2 className="mt-8 text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-white sm:text-7xl lg:text-[6rem]">

              Welcome to

              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                my portfolio.
              </span>

            </h2>

            <p className="mt-7 text-[9px] tracking-[0.45em] text-zinc-600 sm:text-[10px]">
              ACCESS GRANTED // UTKARSH.V
            </p>

          </div>

        </div>
      )}

    </div>
  );
}