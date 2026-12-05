"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, Compass, Pause, Play, RotateCcw, Sparkles } from "lucide-react";

const TOTAL_FRAMES = 193;
const INITIAL_PRELOAD_COUNT = 24;
const TARGET_FPS = 24;
const END_PAUSE_MS = 1600;

function getFramePath(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, "0");
  return `/animations/hospital/ezgif-frame-${num}.jpg`;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export function HospitalScrollSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef<number>(0);

  const [loadedCount, setLoadedCount] = useState(0);
  const [initialReady, setInitialReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [activeFrame, setActiveFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const progress = Math.round(((activeFrame + 1) / TOTAL_FRAMES) * 100);

  const chapter = useMemo(() => {
    if (activeFrame < 65) {
      return {
        tag: "Sequence 01 · Fragmentation",
        badge: "Disconnected Maze",
        badgeClass: "bg-error-container text-on-error-container",
        title: "Healthcare should not feel like a maze.",
        description:
          "Patients navigate scattered signs—admissions, diagnostics, billing, labs, and pharmacies—with no single guide.",
      };
    }
    if (activeFrame < 135) {
      return {
        tag: "Sequence 02 · Guided Triage",
        badge: "Connecting Pathways",
        badgeClass: "bg-primary-fixed text-primary",
        title: "Every department begins to align.",
        description:
          "As CareBridge synchronizes live bed availability, OPD queues, and your Health Passport, the path forward illuminates.",
      };
    }
    return {
      tag: "Sequence 03 · Unified Continuum",
      badge: "Connected Atrium",
      badgeClass: "bg-secondary-fixed text-secondary",
      title: "From uncertainty to calm clarity.",
      description:
        "Admission, diagnostics, specialists, pharmacy, and discharge converge into one living CareBridge bridge around you.",
    };
  }, [activeFrame]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setIsPlaying(false);
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndex)));
    let img = imagesRef.current[clamped];

    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const back = imagesRef.current[clamped - offset];
        if (back && back.complete && back.naturalWidth > 0) {
          img = back;
          break;
        }
        const fwd = imagesRef.current[clamped + offset];
        if (fwd && fwd.complete && fwd.naturalWidth > 0) {
          img = fwd;
          break;
        }
      }
    }

    if (img && img.complete && img.naturalWidth > 0) {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      drawImageCover(ctx, img, canvas.width, canvas.height);
    }
  };

  // Preload first 24 frames, then progressively load all 193 frames
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    let errors = 0;

    const loadSingle = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = getFramePath(idx);
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[idx] = img;
          loaded += 1;
          setLoadedCount(loaded);
          if (idx === 0 || idx === currentFrameRef.current) {
            renderFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => {
          if (cancelled) return;
          errors += 1;
          if (idx === 0 && errors >= 3) {
            setLoadFailed(true);
          }
          resolve();
        };
      });

    (async () => {
      const firstBatch = Array.from({ length: INITIAL_PRELOAD_COUNT }, (_, i) => loadSingle(i));
      await Promise.all(firstBatch);
      if (cancelled) return;
      if (loaded === 0 && errors > 0) {
        setLoadFailed(true);
        return;
      }
      setInitialReady(true);
      renderFrame(currentFrameRef.current);

      for (let start = INITIAL_PRELOAD_COUNT; start < TOTAL_FRAMES; start += 12) {
        if (cancelled) break;
        const batch = [];
        for (let i = start; i < Math.min(start + 12, TOTAL_FRAMES); i++) {
          batch.push(loadSingle(i));
        }
        await Promise.all(batch);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Resize listener to preserve crisp aspect ratio
  useEffect(() => {
    const handleResize = () => renderFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Automatic smooth playback loop (no scrolling required!)
  useEffect(() => {
    if (!initialReady || !isPlaying || reducedMotion || loadFailed) return;

    let rafId = 0;
    let lastTime = performance.now();
    let endPauseUntil = 0;
    const frameInterval = 1000 / TARGET_FPS;

    const tick = (now: number) => {
      if (endPauseUntil > 0) {
        if (now >= endPauseUntil) {
          endPauseUntil = 0;
          currentFrameRef.current = 0;
          setActiveFrame(0);
          renderFrame(0);
          lastTime = now;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - lastTime;
      if (elapsed >= frameInterval) {
        lastTime = now - (elapsed % frameInterval);
        const next = currentFrameRef.current + 1;
        if (next >= TOTAL_FRAMES) {
          endPauseUntil = now + END_PAUSE_MS;
        } else {
          // Only advance if the target frame is loaded (or fallback smoothly once loaded)
          currentFrameRef.current = next;
          setActiveFrame(next);
          renderFrame(next);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [initialReady, isPlaying, reducedMotion, loadFailed]);

  // GSAP subtle entrance reveal for the stage container
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hospital-stage-enter", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const jumpToFrame = (frameIdx: number) => {
    const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameIdx));
    currentFrameRef.current = clamped;
    setActiveFrame(clamped);
    renderFrame(clamped);
  };

  return (
    <section
      ref={sectionRef}
      id="hospital-journey"
      aria-label="Cinematic hospital journey animation"
      className="relative w-full py-16 md:py-24 px-5 sm:px-8"
      style={{
        background:
          "linear-gradient(180deg, var(--cb-hero-bot) 0%, var(--cb-surface-low) 55%, var(--cb-surface) 100%)",
      }}
    >
      <div className="hospital-stage-enter max-w-7xl w-full mx-auto">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end mb-6">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel text-primary text-xs font-semibold mb-3">
              <Compass className="w-3.5 h-3.5" />
              The Fragmentation Gap · Live Hospital Sequence
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-on-surface">
              Healthcare should not feel like a maze.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-2">
            <p className="text-sm text-on-surface-variant lg:text-right max-w-md">
              Watch disconnected hospital corridors automatically align into one luminous, unified CareBridge pathway.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause hospital animation" : "Play hospital animation"}
                className="inline-flex items-center gap-1.5 rounded-full glass-panel-strong px-3.5 py-1.5 text-xs font-semibold text-on-surface hover:border-primary/45 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-primary" /> : <Play className="w-3.5 h-3.5 text-primary" />}
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  jumpToFrame(0);
                  setIsPlaying(true);
                }}
                aria-label="Restart hospital animation"
                className="inline-flex items-center gap-1 rounded-full glass-panel-strong px-3 py-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay
              </button>
              <span className="text-xs font-medium text-on-surface-variant ml-1">
                {String(activeFrame + 1).padStart(3, "0")} / {TOTAL_FRAMES}
              </span>
            </div>
          </div>
        </div>

        {/* Canvas Stage */}
        <div className="relative w-full h-[460px] sm:h-[540px] md:h-[620px] rounded-3xl overflow-hidden shadow-2xl bg-[#0b1f33] border border-white/60 dark:border-outline-variant/30">
          {/* Poster Fallback Image */}
          <img
            src={getFramePath(0)}
            alt="Hospital maze corridor poster"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Auto-Playing HTML Canvas */}
          {!loadFailed && (
            <canvas
              ref={canvasRef}
              aria-label="Automatic hospital maze to unified care bridge animation"
              className="relative z-10 w-full h-full block"
            />
          )}

          {/* Subtle Gradient Contrast Scrim */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#081a2d]/80 via-transparent to-[#081a2d]/20" />

          {/* Preloading / Playback Status Pill */}
          <div className="absolute top-4 left-4 right-4 sm:right-auto z-30 flex flex-wrap items-center gap-2.5">
            <div className="glass-panel-strong rounded-full px-3.5 py-1.5 flex items-center gap-2.5 text-xs font-medium text-on-surface">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>
                {!initialReady
                  ? `Loading sequence (${Math.min(loadedCount, INITIAL_PRELOAD_COUNT)}/${INITIAL_PRELOAD_COUNT})`
                  : isPlaying
                  ? "Playing automatically"
                  : "Paused"}
              </span>
              <div className="w-20 h-1.5 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full bg-primary transition-all duration-150" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          {/* Dynamic Glassmorphic Story Overlay */}
          <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-auto md:max-w-md z-30 glass-panel-strong rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                {chapter.tag}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${chapter.badgeClass}`}>
                {chapter.badge}
              </span>
            </div>
            <h3 className="font-editorial text-lg font-semibold text-on-surface mb-1">
              {chapter.title}
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {chapter.description}
            </p>

            {/* Quick Chapter Scrubbers */}
            <div className="mt-3 pt-3 border-t border-outline-variant/30 flex items-center gap-2">
              {[
                { label: "01 Maze", frame: 0 },
                { label: "02 Transition", frame: 96 },
                { label: "03 CareBridge", frame: 192 },
              ].map((step) => (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => jumpToFrame(step.frame)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-surface-container/80 hover:bg-primary hover:text-on-primary text-on-surface transition-colors cursor-pointer"
                >
                  {step.label}
                </button>
              ))}
            </div>
          </div>

          <a
            href="#approach"
            className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-8 right-8 z-30 glass-panel-strong rounded-full px-4 py-2 text-xs font-semibold text-on-surface hover:border-primary/50 transition-colors"
          >
            Continue Story
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
