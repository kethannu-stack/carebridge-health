"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".hero-heart-wrap", {
        scale: 0.92,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.12,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--cb-hero-top) 0%, var(--cb-hero-mid) 54%, var(--cb-hero-bot) 100%)",
      }}
    >
      {/* Atmospheric sky-blue aura */}
      <div className="absolute top-[36%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-white/45 dark:bg-primary/20 blur-3xl pointer-events-none" />

      {/* Top Micro Metadata Row (Heart Blooms Editorial Rhythm) */}
      <div className="hero-stagger relative z-10 max-w-7xl w-full mx-auto flex justify-between items-center pt-2 text-[11px] font-medium tracking-wider uppercase text-on-surface-variant/80">
        <span>CareBridge Ecosystem</span>
        <span className="hidden sm:inline">Healthcare, connected around you.</span>
        <span>Clinical Continuity ©2025</span>
      </div>

      {/* Centerpiece: Oversized Editorial Headline + 3D Anatomical Heart */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto flex flex-col items-center justify-center py-6">
        <div className="relative w-full flex items-center justify-center min-h-[340px] sm:min-h-[420px] md:min-h-[500px]">
          <h1 className="hero-stagger font-editorial text-[52px] sm:text-[86px] md:text-[124px] lg:text-[148px] font-semibold leading-[0.94] tracking-[-0.03em] text-white dark:text-[#f0f7ff] text-center select-none z-0 drop-shadow-[0_12px_36px_rgba(0,48,96,0.18)]">
            <span className="block mb-3 md:mb-6">Healthcare.</span>
            <span className="block text-white/95">Reconnected.</span>
          </h1>

          {/* 3D Anatomical Heart Visual */}
          <div className="hero-heart-wrap absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="relative w-[290px] sm:w-[390px] md:w-[490px] aspect-[4/3] animate-float-slow">
              <img
                src="/images/stitch/carebridge_landing_page/img-0.jpg"
                alt="Translucent 3D anatomical heart rendered in sapphire blue and crimson-violet vascular detail"
                className="w-full h-full object-contain [mask-image:radial-gradient(ellipse_62%_64%_at_50%_50%,black_44%,transparent_74%)] drop-shadow-[0_24px_48px_rgba(0,68,128,0.22)]"
              />
              {/* Pulsing Hotspot Orbs */}
              <div className="absolute top-[28%] left-[34%] w-4 h-4 rounded-full bg-secondary-fixed-dim/90 border border-white shadow-md animate-orb" />
              <div
                className="absolute bottom-[33%] right-[30%] w-3.5 h-3.5 rounded-full bg-white/95 border border-secondary-fixed-dim shadow-md animate-orb"
                style={{ animationDelay: "1.2s" }}
              />
            </div>
          </div>

          {/* Floating Editorial Medical Micro-Chips */}
          <div className="hero-stagger hidden md:flex items-center gap-2 glass-panel rounded-full px-4 py-2 absolute top-10 left-4 lg:left-10 z-20 text-xs font-medium text-on-surface">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            Live ICU &amp; Bed Telemetry
          </div>
          <div className="hero-stagger hidden md:flex items-center gap-2 glass-panel rounded-full px-4 py-2 absolute bottom-12 right-4 lg:right-10 z-20 text-xs font-medium text-on-surface">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Opaque Emergency QR Passport
          </div>
        </div>

        {/* Supporting Copy & Actions */}
        <div className="hero-stagger relative z-20 mt-4 md:mt-6 max-w-2xl mx-auto text-center">
          <p className="text-base sm:text-lg text-on-surface/85 leading-relaxed mb-6">
            One connected journey for discovering care, understanding health, and staying supported through recovery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#hospital-journey"
              className="inline-flex items-center gap-2 bg-primary text-on-primary text-sm font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-primary-container transition-all duration-200 active:scale-95"
            >
              Explore CareBridge
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 glass-panel text-on-surface text-sm font-semibold px-6 py-3 rounded-full hover:bg-surface-lowest/90 dark:hover:bg-surface-high transition-all duration-200 active:scale-95"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Supporting Labels */}
      <div className="hero-stagger relative z-10 max-w-7xl w-full mx-auto flex justify-between items-end text-[11px] font-medium tracking-wide text-on-surface-variant/85 pt-4">
        <span>Real-Time Care Discovery</span>
        <span className="hidden sm:inline">Unified Health Passport</span>
        <span>Post-Discharge Continuity</span>
      </div>
    </section>
  );
}

