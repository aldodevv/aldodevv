"use client";

import React, { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Instagram, RotateCcw } from "lucide-react";
import GalaxyParticleCanvas, {
  DragRotationState,
  PointerWakeState,
} from "../components/GalaxyParticleCanvas";
import { clamp, lerp, smoothstep, usePrefersReducedMotion } from "../hooks/useScrollProgress";

const BUILT_WITH_ICONS = [
  { name: "Flutter", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Kotlin", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
  { name: "Swift", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg" },
];

const MANIFESTO_WORDS =
  "Great software isn’t just pixels or prototypes. It’s built for real users, with rock-solid architecture, native speed, and zero-compromise security. Shipping from day one, and scaling cleanly as products grow.".split(
    " "
  );

function StaggeredLabel({ text, baseDelay = 0.75 }: { text: string; baseDelay?: number }) {
  return (
    <span aria-hidden="true" className="inline-flex">
      {text.split("").map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block animate-astra-letter"
          style={{ animationDelay: `${(baseDelay + idx * 0.045).toFixed(3)}s` }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export default function HeroManifestoChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const dragSurfaceRef = useRef<HTMLButtonElement>(null);
  const bottomBlendRef = useRef<HTMLDivElement>(null);
  const manifestoWrapRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const scrollProgressRef = useRef(0);
  const activeRef = useRef(true);
  const dragRotationRef = useRef<DragRotationState>({
    targetX: 0,
    targetY: 0,
    isDragging: false,
  });
  const pointerRef = useRef<PointerWakeState>({
    nx: 0,
    ny: 0,
    vx: 0,
    vy: 0,
    active: false,
  });
  const dragStartRef = useRef<{ x: number; y: number; rotX: number; rotY: number } | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const [replayNonce, setReplayNonce] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  // Pause GPU render loop when scrolled completely away from Section 1
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        activeRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Window-level pointer tracking so hovering anywhere over Section 1 scatters particles
  // (including over Aldo/devv labels, CTA bar, navbar, and dispersed Manifesto text)
  useEffect(() => {
    if (reducedMotion) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!activeRef.current) {
        pointerRef.current.active = false;
        return;
      }
      const wrap = canvasWrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom || e.clientX < rect.left || e.clientX > rect.right) {
        pointerRef.current.active = false;
        lastPointerRef.current = null;
        return;
      }
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

      if (lastPointerRef.current) {
        const dx = (e.clientX - lastPointerRef.current.x) / Math.max(1, rect.width);
        const dy = -(e.clientY - lastPointerRef.current.y) / Math.max(1, rect.height);
        pointerRef.current.vx = clamp(dx * 5.2, -0.35, 0.35);
        pointerRef.current.vy = clamp(dy * 5.2, -0.35, 0.35);
      }
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      pointerRef.current.nx = nx;
      pointerRef.current.ny = ny;
      pointerRef.current.active = true;
    };

    const handleWindowPointerLeave = () => {
      pointerRef.current.active = false;
      lastPointerRef.current = null;
    };

    window.addEventListener("pointermove", handleWindowPointerMove, { passive: true });
    document.addEventListener("pointerleave", handleWindowPointerLeave);
    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      document.removeEventListener("pointerleave", handleWindowPointerLeave);
    };
  }, [reducedMotion]);

  // Scroll-scrubbed orchestration writing directly to refs (zero React re-renders)
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / total, 0, 1);
      scrollProgressRef.current = p;

      // 1. Fade out Hero overlays cleanly before Manifesto enters (0.10 -> 0.28)
      if (heroOverlayRef.current) {
        const fadeOut = smoothstep(0.1, 0.28, p);
        heroOverlayRef.current.style.opacity = (1 - fadeOut).toFixed(3);
        heroOverlayRef.current.style.transform = `translate3d(0, ${(-fadeOut * 26).toFixed(1)}px, 0)`;
        heroOverlayRef.current.style.visibility = fadeOut >= 0.99 ? "hidden" : "visible";
      }

      // Disable drag surface once hero fades out so manifesto scrolling/selection feels native
      if (dragSurfaceRef.current) {
        dragSurfaceRef.current.style.pointerEvents = p > 0.34 ? "none" : "auto";
      }

      // 2. Dynamic center-column CSS mask-image dims stars behind Manifesto while keeping rails bright
      if (canvasWrapRef.current) {
        const maskStrength = smoothstep(0.3, 0.52, p) * 0.72;
        if (maskStrength > 0.01) {
          const midAlpha = (1 - maskStrength).toFixed(3);
          const maskValue = `linear-gradient(to right, #000 calc(50% - 540px), rgba(0,0,0,${midAlpha}) calc(50% - 360px), rgba(0,0,0,${midAlpha}) calc(50% + 360px), #000 calc(50% + 540px))`;
          canvasWrapRef.current.style.webkitMaskImage = maskValue;
          canvasWrapRef.current.style.maskImage = maskValue;
        } else {
          canvasWrapRef.current.style.webkitMaskImage = "none";
          canvasWrapRef.current.style.maskImage = "none";
        }
      }

      // 3. Fade in Manifesto container (0.34 -> 0.48)
      if (manifestoWrapRef.current) {
        const fadeIn = smoothstep(0.34, 0.48, p);
        manifestoWrapRef.current.style.opacity = fadeIn.toFixed(3);
        manifestoWrapRef.current.style.transform = `translate3d(0, ${((1 - fadeIn) * 24).toFixed(1)}px, 0)`;
        manifestoWrapRef.current.style.pointerEvents = fadeIn > 0.5 ? "auto" : "none";
      }

      // 4. Word-by-word illumination (0.42 -> 0.90)
      const wordCount = MANIFESTO_WORDS.length;
      const wordProgress = clamp((p - 0.42) / 0.48, 0, 1);
      for (let i = 0; i < wordCount; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const start = i / wordCount;
        const end = start + 2.2 / wordCount;
        const local = smoothstep(start, end, wordProgress);
        span.style.opacity = lerp(0.16, 1, local).toFixed(3);
      }

      // 5. Seamless bottom fade into #101010 obsidian Chapter 2
      if (bottomBlendRef.current) {
        const blend = smoothstep(0.76, 0.98, p);
        bottomBlendRef.current.style.opacity = blend.toFixed(3);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRotationRef.current.isDragging = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: dragRotationRef.current.targetX,
      rotY: dragRotationRef.current.targetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

    if (lastPointerRef.current) {
      const dx = (e.clientX - lastPointerRef.current.x) / Math.max(1, rect.width);
      const dy = -(e.clientY - lastPointerRef.current.y) / Math.max(1, rect.height);
      pointerRef.current.vx = clamp(dx * 5.2, -0.35, 0.35);
      pointerRef.current.vy = clamp(dy * 5.2, -0.35, 0.35);
    }
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    pointerRef.current.nx = nx;
    pointerRef.current.ny = ny;
    pointerRef.current.active = true;

    if (dragStartRef.current && dragRotationRef.current.isDragging) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      dragRotationRef.current.targetY = clamp(dragStartRef.current.rotY + dx * 0.0055, -1.15, 1.15);
      dragRotationRef.current.targetX = clamp(dragStartRef.current.rotX + dy * 0.0045, -0.78, 0.78);
    }
  };

  const handlePointerUp = () => {
    dragRotationRef.current.isDragging = false;
    dragStartRef.current = null;
  };

  const handlePointerLeave = () => {
    dragRotationRef.current.isDragging = false;
    dragStartRef.current = null;
    pointerRef.current.active = false;
    lastPointerRef.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = 0.22;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      dragRotationRef.current.targetY = clamp(dragRotationRef.current.targetY - step, -1.15, 1.15);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      dragRotationRef.current.targetY = clamp(dragRotationRef.current.targetY + step, -1.15, 1.15);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      dragRotationRef.current.targetX = clamp(dragRotationRef.current.targetX - step, -0.78, 0.78);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      dragRotationRef.current.targetX = clamp(dragRotationRef.current.targetX + step, -0.78, 0.78);
    }
  };

  const handleReplay = () => {
    dragRotationRef.current.targetX = 0;
    dragRotationRef.current.targetY = 0;
    setReplayNonce((n) => n + 1);
  };

  const scrollToProjects = () => {
    const el = document.getElementById("ProjectsGrid");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (reducedMotion) {
    return (
      <section id="Hero" className="relative bg-black pt-32 pb-24 px-[var(--home-gutter)] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 astra-ambient-backdrop opacity-55" />
        <div className="pointer-events-none absolute inset-0 opacity-75">
          <GalaxyParticleCanvas
            scrollProgressRef={scrollProgressRef}
            replayNonce={replayNonce}
            reducedMotion
            dragRotationRef={dragRotationRef}
            pointerRef={pointerRef}
            activeRef={activeRef}
          />
        </div>
        <div className="relative z-10 max-w-[820px] mx-auto text-center space-y-6">
          <h1 className="font-display font-medium text-[clamp(32px,5.6vmin,54px)] leading-[1.12] tracking-[-0.025em] text-[#fafafa]">
            Aldo · Mobile &amp; web built to scale
          </h1>
          <button type="button" onClick={scrollToProjects} className="btn-skydive-primary">
            Explore my work
          </button>
          <p
            id="PortfolioAbout"
            className="pt-16 font-display font-medium text-[clamp(22px,4.45vmin,40px)] leading-[1.3] tracking-[-0.01em] text-[#f5f5f5]"
          >
            {MANIFESTO_WORDS.join(" ")}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="Hero"
      ref={sectionRef}
      className="relative w-full h-[290vh] bg-black"
      aria-label="Hero galaxy and introduction"
    >
      {/* Invisible anchor for #PortfolioAbout smooth scroll targeting Beat 1B */}
      <div id="PortfolioAbout" className="absolute top-[58%] left-0 h-px w-px pointer-events-none" />

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Astra inverse vignette deep-navy radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 astra-ambient-backdrop animate-astra-ambient"
        />

        {/* Subtle procedural film grain */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 astra-grain" />

        {/* WebGL Galaxy Particle Field wrapped for dynamic center-column CSS mask-image */}
        <div
          ref={canvasWrapRef}
          className="pointer-events-none absolute inset-0 will-change-[mask-image]"
        >
          <GalaxyParticleCanvas
            scrollProgressRef={scrollProgressRef}
            replayNonce={replayNonce}
            reducedMotion={false}
            dragRotationRef={dragRotationRef}
            pointerRef={pointerRef}
            activeRef={activeRef}
          />
        </div>

        {/* Full-hero interactive 3D drag + arrow-key surface */}
        <button
          ref={dragSurfaceRef}
          type="button"
          aria-label="Drag or use arrow keys to rotate the galaxy star field"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 z-10 w-full h-full cursor-grab active:cursor-grabbing bg-transparent focus-visible:outline-2 focus-visible:outline-white/70 focus-visible:-outline-offset-4 touch-pan-y"
        />

        {/* Beat 1A: Hero Overlays (no CSS fill-mode animation on this scroll-controlled wrapper!) */}
        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 z-20 will-change-[opacity,transform]"
        >
          <h1 className="sr-only">
            Akhmad Aldo (aldodevv) — Mobile &amp; web built to scale
          </h1>

          {/* Flanking Astra-style Editorial Labels (Desktop md+) keeping blazing spiral core open */}
          <div
            key={`left-${replayNonce}`}
            className="hidden md:flex flex-col items-start absolute left-[var(--home-gutter)] top-1/2 -translate-y-1/2 select-none"
          >
            <div className="font-display font-medium text-[clamp(38px,4.6vw,58px)] leading-none tracking-[-0.03em] text-[#fafafa] [text-shadow:0_2px_6px_rgba(0,0,0,0.65),0_0_20px_rgba(0,0,0,0.45)]">
              <StaggeredLabel text="Aldo" baseDelay={0.65} />
            </div>
            <span className="mt-2 text-[12px] uppercase tracking-[0.14em] text-[#8f8f8f] animate-hero-enter-fade">
              Akhmad Aldo Sari
            </span>
          </div>

          <div
            key={`right-${replayNonce}`}
            className="hidden md:flex flex-col items-end text-right absolute right-[var(--home-gutter)] top-1/2 -translate-y-1/2 select-none"
          >
            <div className="font-display font-medium text-[clamp(38px,4.6vw,58px)] leading-none tracking-[-0.03em] text-[#fafafa] [text-shadow:0_2px_6px_rgba(0,0,0,0.65),0_0_20px_rgba(0,0,0,0.45)]">
              <StaggeredLabel text="devv" baseDelay={0.85} />
            </div>
            <span className="mt-2 text-[12px] uppercase tracking-[0.14em] text-[#8f8f8f] animate-hero-enter-fade">
              Mobile &amp; Web
            </span>
          </div>

          {/* Lower-Center Action Bar */}
          <div className="absolute bottom-9 sm:bottom-11 left-1/2 -translate-x-1/2 w-full max-w-[540px] px-6 flex flex-col items-center text-center">
            <div className="md:hidden font-display font-medium text-[28px] tracking-[-0.03em] text-[#fafafa] mb-1 [text-shadow:0_2px_8px_rgba(0,0,0,0.75)]">
              aldodevv
            </div>
            <p className="font-display font-medium text-[16px] sm:text-[20px] tracking-[-0.015em] text-[#f5f5f5]/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
              Mobile &amp; web built to scale
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-skydive-primary"
              >
                Explore my work
              </button>

              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-8 h-8 rounded-full border border-white/15 bg-black/45 hover:bg-white/15 backdrop-blur-md text-[#e0e0e0] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com/in/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full border border-white/15 bg-black/45 hover:bg-white/15 backdrop-blur-md text-[#e0e0e0] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://instagram.com/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full border border-white/15 bg-black/45 hover:bg-white/15 backdrop-blur-md text-[#e0e0e0] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom-Left Subtle Stack Anchor + Drag Hint */}
          <div className="hidden lg:flex flex-col gap-1.5 absolute bottom-6 left-[var(--home-gutter)] text-[12px] text-[#8f8f8f]">
            <div className="flex items-center gap-2">
              <span>Built with</span>
              <div className="flex items-center -space-x-1">
                {BUILT_WITH_ICONS.map((item) => (
                  <span
                    key={item.name}
                    title={item.name}
                    className="w-5.5 h-5.5 rounded-full bg-[#12161c]/90 border border-white/15 flex items-center justify-center"
                  >
                    <img src={item.src} alt={item.name} className="w-3 h-3 object-contain" />
                  </span>
                ))}
              </div>
              <span className="text-[#acacac] font-medium">+20 more</span>
            </div>
            <span className="text-[11px] tracking-[0.04em] text-white/40">
              Drag or use arrow keys to rotate
            </span>
          </div>

          {/* Bottom-Right Replay Button (matching Astra's 36x36px circular replay button) */}
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay galaxy animation"
            title="Replay galaxy animation"
            className="pointer-events-auto absolute bottom-5 right-5 z-30 w-[36px] h-[36px] rounded-full bg-white/15 hover:bg-white/25 text-white/85 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Beat 1B: Word-by-Word Scroll-Scrubbed Manifesto */}
        <div
          ref={manifestoWrapRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 z-20 flex items-center justify-center px-6 will-change-[opacity,transform]"
        >
          <p className="font-display font-medium text-[clamp(22px,4.45vmin,40px)] leading-[1.3] tracking-[-0.01em] text-[#f5f5f5] max-w-[829px] w-[86vw] text-center">
            {MANIFESTO_WORDS.map((word, idx) => (
              <React.Fragment key={`${word}-${idx}`}>
                <span
                  ref={(node) => {
                    wordRefs.current[idx] = node;
                  }}
                  style={{ opacity: 0.16 }}
                  className="inline-block transition-none will-change-[opacity]"
                >
                  {word}
                </span>
                {idx < MANIFESTO_WORDS.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* Seamless bottom blend from #000000 into #101010 obsidian Chapter 2 */}
        <div
          ref={bottomBlendRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_top,#101010_0%,transparent_100%)] z-20 will-change-[opacity]"
        />
      </div>
    </section>
  );
}
