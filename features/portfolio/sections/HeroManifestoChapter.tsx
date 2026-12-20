"use client";

import React, { useEffect, useRef } from "react";
import { Github, Linkedin, Instagram } from "lucide-react";
import { clamp, lerp, smoothstep, usePrefersReducedMotion } from "../hooks/useScrollProgress";

interface OrbitCard {
  id: string;
  src: string;
  alt: string;
  bg: string;
  isPortrait?: boolean;
  /** Target scatter offset in viewport fractions (from center) */
  sx: number;
  sy: number;
  /** Depth scale when scattered */
  scale: number;
  /** Opacity when scattered */
  opacity: number;
}

const ORBIT_CARDS: OrbitCard[] = [
  { id: "mux", src: "/assets/mux.png", alt: "Akhmad Aldo", bg: "#2b2522", isPortrait: true, sx: -0.38, sy: -0.28, scale: 1.18, opacity: 0.92 },
  { id: "flutter", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg", alt: "Flutter", bg: "#1c2a38", sx: 0.36, sy: -0.31, scale: 1.08, opacity: 0.88 },
  { id: "qlola-ib", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131334/qlola_ib_esqw6r.webp", alt: "QLola IB Token", bg: "#1d2734", sx: -0.44, sy: 0.06, scale: 0.92, opacity: 0.72 },
  { id: "react", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", alt: "React", bg: "#1a282e", sx: 0.43, sy: 0.04, scale: 1.14, opacity: 0.86 },
  { id: "me", src: "/assets/me.png", alt: "Aldo profile", bg: "#2d2624", isPortrait: true, sx: -0.31, sy: 0.34, scale: 1.1, opacity: 0.84 },
  { id: "nextjs", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", alt: "Next.js", bg: "#2a2a2a", sx: 0.32, sy: 0.33, scale: 1.0, opacity: 0.78 },
  { id: "kotlin", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg", alt: "Kotlin", bg: "#2a2232", sx: -0.22, sy: -0.41, scale: 0.72, opacity: 0.42 },
  { id: "swift", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg", alt: "Swift", bg: "#32221c", sx: 0.21, sy: -0.40, scale: 0.76, opacity: 0.46 },
  { id: "qlola-mob", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131357/ql_ahxyej.webp", alt: "QLola Mobile", bg: "#1e2736", sx: -0.16, sy: 0.42, scale: 0.68, opacity: 0.38 },
  { id: "ts", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", alt: "TypeScript", bg: "#1b2836", sx: 0.14, sy: 0.41, scale: 0.74, opacity: 0.45 },
  { id: "go", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg", alt: "Go", bg: "#192b2f", sx: -0.46, sy: -0.16, scale: 0.64, opacity: 0.32 },
  { id: "idn", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131760/9258cc_10a2e00d0ba94f77b2d94b1ec687cafe_mv2_vqrl8a.avif", alt: "IDN Media", bg: "#2d1f21", sx: 0.45, sy: -0.15, scale: 0.66, opacity: 0.34 },
  { id: "figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", alt: "Figma", bg: "#28222c", sx: -0.39, sy: 0.24, scale: 0.62, opacity: 0.28 },
  { id: "sprii", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131870/logo_i2sotk.png", alt: "Spriicommerce", bg: "#2c241d", sx: 0.39, sy: 0.22, scale: 0.62, opacity: 0.28 },
  { id: "mpp", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131290/mpp_jn5sht.webp", alt: "Media Pintar", bg: "#282022", sx: -0.05, sy: -0.44, scale: 0.56, opacity: 0.22 },
  { id: "node", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", alt: "Node.js", bg: "#1c2821", sx: 0.04, sy: 0.45, scale: 0.58, opacity: 0.24 },
];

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

export default function HeroManifestoChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroCenterRef = useRef<HTMLDivElement>(null);
  const worksWithRef = useRef<HTMLDivElement>(null);
  const manifestoWrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let angleOffset = 0;
    const ORBIT_SPEED = (Math.PI * 2) / 100000; // 100s per full revolution

    const tick = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      angleOffset += dt * ORBIT_SPEED;

      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight);
        const p = clamp(-rect.top / total, 0, 1);

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const isSmall = vw < 768;

        // Orbit ellipse radii
        const rx = isSmall ? Math.min(vw * 0.44, 210) : Math.min(vw * 0.34, 420);
        const ry = isSmall ? Math.min(vh * 0.33, 250) : Math.min(vh * 0.36, 310);

        // Scatter factor transitions cards smoothly from orbital ring to multi-depth scatter field
        const scatterT = smoothstep(0.18, 0.5, p);
        const driftY = Math.max(0, p - 0.5) * -90;

        ORBIT_CARDS.forEach((card, i) => {
          const node = cardRefs.current[i];
          if (!node) return;
          const theta = angleOffset + (i / ORBIT_CARDS.length) * Math.PI * 2;
          const ox = Math.cos(theta) * rx;
          const oy = Math.sin(theta) * ry;

          const sx = card.sx * vw;
          const sy = card.sy * vh + driftY * (0.4 + card.scale * 0.6);

          const x = lerp(ox, sx, scatterT);
          const y = lerp(oy, sy, scatterT);
          const scale = lerp(1, card.scale, scatterT);
          const opacity = lerp(isSmall ? 0.86 : 0.94, card.opacity, scatterT);

          node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          node.style.opacity = opacity.toFixed(3);
        });

        // Hero Center fade-out (0.14 -> 0.32)
        if (heroCenterRef.current) {
          const fadeOut = smoothstep(0.14, 0.32, p);
          heroCenterRef.current.style.opacity = (1 - fadeOut).toFixed(3);
          heroCenterRef.current.style.transform = `translate3d(0, ${(-fadeOut * 28).toFixed(1)}px, 0) scale(${(1 - fadeOut * 0.04).toFixed(3)})`;
          heroCenterRef.current.style.pointerEvents = fadeOut > 0.7 ? "none" : "auto";
        }

        // Bottom-right Built With bar fade-out
        if (worksWithRef.current) {
          const fadeOut = smoothstep(0.08, 0.24, p);
          worksWithRef.current.style.opacity = (1 - fadeOut).toFixed(3);
        }

        // Manifesto container fade-in (0.32 -> 0.45)
        if (manifestoWrapRef.current) {
          const fadeIn = smoothstep(0.32, 0.45, p);
          manifestoWrapRef.current.style.opacity = fadeIn.toFixed(3);
          manifestoWrapRef.current.style.transform = `translate3d(0, ${((1 - fadeIn) * 24).toFixed(1)}px, 0)`;
          manifestoWrapRef.current.style.pointerEvents = fadeIn > 0.5 ? "auto" : "none";
        }

        // Word-by-word illumination across p: 0.42 -> 0.90
        const wordCount = MANIFESTO_WORDS.length;
        const wordProgress = clamp((p - 0.42) / 0.48, 0, 1);
        for (let i = 0; i < wordCount; i++) {
          const span = wordRefs.current[i];
          if (!span) continue;
          const start = i / wordCount;
          const end = start + 2.2 / wordCount;
          const local = smoothstep(start, end, wordProgress);
          const op = lerp(0.16, 1, local);
          span.style.opacity = op.toFixed(3);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const scrollToProjects = () => {
    const el = document.getElementById("ProjectsGrid");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (reducedMotion) {
    return (
      <section id="Hero" className="relative bg-[#101010] pt-32 pb-20 px-[var(--home-gutter)]">
        <div className="max-w-[820px] mx-auto text-center space-y-6">
          <h1 className="font-display font-medium text-[clamp(32px,5.6vmin,54px)] leading-[1.12] tracking-[-0.025em] text-[#f5f5f5]">
            Mobile &amp; web
            <br />
            built to scale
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
      className="relative w-full h-[290vh] bg-[#101010]"
      aria-label="Hero and introduction"
    >
      {/* Invisible anchor for #PortfolioAbout smooth scroll targeting Beat 1B */}
      <div id="PortfolioAbout" className="absolute top-[58%] left-0 h-px w-px pointer-events-none" />

      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Subtle ambient radial depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(235,143,75,0.055),transparent_72%)]"
        />

        {/* 16 Orbiting / Scattering Studio Cards */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {ORBIT_CARDS.map((card, i) => (
            <div
              key={card.id}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              style={{
                backgroundColor: card.bg,
                transform: "translate3d(0px, 0px, 0) translate(-50%, -50%)",
                opacity: 0,
              }}
              className="absolute left-1/2 top-1/2 w-[50px] h-[62px] md:w-[66px] md:h-[82px] rounded-[14px] border border-white/10 shadow-[0_14px_30px_rgba(0,0,0,0.45)] flex items-center justify-center overflow-hidden will-change-transform"
            >
              {card.isPortrait ? (
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              ) : (
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-7 h-7 md:w-8 md:h-8 object-contain"
                  loading="eager"
                />
              )}
            </div>
          ))}
        </div>

        {/* Beat 1A: Hero Centerpiece */}
        <div
          ref={heroCenterRef}
          className="relative z-10 will-change-[opacity,transform]"
        >
          <div className="flex flex-col items-center text-center px-6 animate-hero-enter">
            <h1 className="font-display font-medium text-[clamp(32px,5.6vmin,54px)] leading-[1.12] tracking-[-0.025em] text-[#f5f5f5] max-w-[14ch]">
              Mobile &amp; web
              <br />
              built to scale
            </h1>

            <div className="mt-7">
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-skydive-primary"
              >
                Explore my work
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 text-[13px] text-[#8f8f8f]">
              <span>Connect on</span>
              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-7 h-7 rounded-full border border-[#2e2e2e] bg-[#191919]/90 hover:border-[#5a5a5a] hover:text-[#f5f5f5] text-[#acacac] flex items-center justify-center transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com/in/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-7 h-7 rounded-full border border-[#2e2e2e] bg-[#191919]/90 hover:border-[#5a5a5a] hover:text-[#f5f5f5] text-[#acacac] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://instagram.com/aldodevv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-7 h-7 rounded-full border border-[#2e2e2e] bg-[#191919]/90 hover:border-[#5a5a5a] hover:text-[#f5f5f5] text-[#acacac] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-right anchor: Built with */}
        <div
          ref={worksWithRef}
          className="hidden sm:block absolute bottom-7 right-[var(--home-gutter)] z-10 will-change-[opacity]"
        >
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#8f8f8f] animate-hero-enter-fade">
            <span>Built with</span>
            <div className="flex items-center -space-x-1">
              {BUILT_WITH_ICONS.map((item) => (
                <span
                  key={item.name}
                  title={item.name}
                  className="w-6 h-6 rounded-full bg-[#191919] border border-[#2e2e2e] flex items-center justify-center"
                >
                  <img src={item.src} alt={item.name} className="w-3.5 h-3.5 object-contain" />
                </span>
              ))}
            </div>
            <span className="text-[#acacac] font-medium">+20 more</span>
          </div>
        </div>

        {/* Beat 1B: Word-by-Word Scroll-Scrubbed Manifesto */}
        <div
          ref={manifestoWrapRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 z-10 flex items-center justify-center px-6 will-change-transform"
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
      </div>
    </section>
  );
}
