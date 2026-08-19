"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!glowRef.current) return;

      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;

      glowRef.current.style.setProperty("--mouse-x", `${x}%`);
      glowRef.current.style.setProperty("--mouse-y", `${y}%`);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02030a]">

      {/* =====================================================
          DEEP SPACE BASE
      ====================================================== */}

      <div className="absolute inset-0 bg-[#02030a]" />

      {/* =====================================================
          AURORA CLOUDS
      ====================================================== */}

      <div className="aurora aurora-purple" />

      <div className="aurora aurora-blue" />

      <div className="aurora aurora-pink" />

      <div className="aurora aurora-cyan" />

      {/* =====================================================
          CENTER ATMOSPHERIC LIGHT
      ====================================================== */}

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/[0.025] blur-[140px]" />

      {/* =====================================================
          MOUSE REACTIVE GLOW
      ====================================================== */}

      <div
        ref={glowRef}
        className="mouse-glow"
      />

      {/* =====================================================
          STAR FIELD
      ====================================================== */}

      <div className="stars stars-one" />
      <div className="stars stars-two" />
      <div className="stars stars-three" />

      {/* =====================================================
          CYBER GRID
      ====================================================== */}

      <div className="space-grid" />

      {/* =====================================================
          SCAN LIGHT
      ====================================================== */}

      <div className="scan-light" />

      {/* =====================================================
          VIGNETTE
      ====================================================== */}

      <div className="vignette" />

      {/* =====================================================
          FILM GRAIN
      ====================================================== */}

      <div className="noise" />

      {/* =====================================================
          TOP ATMOSPHERE
      ====================================================== */}

      <div className="absolute left-0 right-0 top-0 h-[35vh] bg-gradient-to-b from-violet-950/[0.12] via-transparent to-transparent" />

      {/* =====================================================
          BOTTOM ATMOSPHERE
      ====================================================== */}

      <div className="absolute bottom-0 left-0 right-0 h-[35vh] bg-gradient-to-t from-cyan-950/[0.08] via-transparent to-transparent" />
    </div>
  );
}