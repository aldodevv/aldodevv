"use client";

import React, { useCallback, useRef, useState } from "react";
import { ArrowRight, GitPullRequest, CheckCircle2, Smartphone, FolderLock } from "lucide-react";
import RosetteMark from "../components/RosetteMark";
import { useStickyProgress } from "../hooks/useScrollProgress";

const TOOL_NODES = [
  { name: "Flutter", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Kotlin", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
  { name: "Swift", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg" },
  { name: "Go", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
  { name: "+20", src: "" },
];

const TEAM_NODES = [
  { name: "QLola IB", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131334/qlola_ib_esqw6r.webp" },
  { name: "QLola Mobile", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131357/ql_ahxyej.webp" },
  { name: "QLola Web", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131544/qlola_by_bri_rpdav0.png" },
  { name: "Sprii", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131870/logo_i2sotk.png" },
  { name: "IDN", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131760/9258cc_10a2e00d0ba94f77b2d94b1ec687cafe_mv2_vqrl8a.avif" },
  { name: "MPP", src: "https://res.cloudinary.com/dyuol7xfx/image/upload/f_auto,q_auto,w_160/v1773131290/mpp_jn5sht.webp" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
];

const TEAM_PINGS = [
  { text: "ship token v2 friday", time: "9:41", pos: "top-[10%] -left-[62%]" },
  { text: "review biometric pr", time: "10:15", pos: "top-[16%] -right-[64%]" },
  { text: "merge mobile release", time: "14:22", pos: "bottom-[18%] -left-[64%]" },
  { text: "deploy to #production", time: "16:08", pos: "bottom-[10%] -right-[68%]", highlight: "#production" },
];

export default function EcosystemOrbitChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"tools" | "team">("tools");
  const [activeToolIdx, setActiveToolIdx] = useState(0);
  const [previewStep, setPreviewStep] = useState(0);
  const [pingCount, setPingCount] = useState(0);

  const handleProgress = useCallback((p: number) => {
    const nextPhase = p >= 0.52 ? "team" : "tools";
    setPhase((prev) => (prev === nextPhase ? prev : nextPhase));

    const nextActive = Math.min(7, Math.floor((p / 0.52) * 8));
    setActiveToolIdx((prev) => (prev === nextActive ? prev : nextActive));

    let nextPreview = 0;
    if (p >= 0.34) nextPreview = 3;
    else if (p >= 0.21) nextPreview = 2;
    else if (p >= 0.08) nextPreview = 1;
    setPreviewStep((prev) => (prev === nextPreview ? prev : nextPreview));

    let nextPings = 0;
    if (p >= 0.88) nextPings = 4;
    else if (p >= 0.77) nextPings = 3;
    else if (p >= 0.66) nextPings = 2;
    else if (p >= 0.56) nextPings = 1;
    setPingCount((prev) => (prev === nextPings ? prev : nextPings));
  }, []);

  useStickyProgress(sectionRef, handleProgress);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const nodes = phase === "tools" ? TOOL_NODES : TEAM_NODES;

  return (
    <section
      id="TechStack"
      ref={sectionRef}
      className="relative w-full h-[340vh] bg-[#101010]"
      aria-label="Tools ecosystem and team collaboration"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center px-[var(--home-gutter)] pt-12">
        {/* Header Crossfade */}
        <div className="relative w-full max-w-[780px] h-[160px] sm:h-[175px] flex items-center justify-center text-center mb-6 sm:mb-10">
          {/* Beat 4A */}
          <div
            className={`absolute inset-x-0 flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              phase === "tools"
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4 pointer-events-none"
            }`}
          >
            <h2 className="font-display font-medium text-[30px] sm:text-[36px] lg:text-[46px] leading-[1.15] tracking-[-0.01em] text-[#f5f5f5]">
              Real work happens in real tools
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#acacac] max-w-[500px]">
              Fluent across 25+ production languages, mobile SDKs, and modern web frameworks.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => scrollTo("ProjectsGrid")}
                className="btn-skydive-pill"
              >
                <span>View all projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Beat 4B */}
          <div
            className={`absolute inset-x-0 flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              phase === "team"
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <h2 className="font-display font-medium text-[30px] sm:text-[36px] lg:text-[46px] leading-[1.15] tracking-[-0.01em] text-[#f5f5f5]">
              Built to ship with great teams
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#acacac] max-w-[520px]">
              Collaborating across mobile, web, backend, and design squads to deliver
              enterprise-grade products.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => scrollTo("closing-cta")}
                className="btn-skydive-pill"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Central Orbital Ring + Floating Cards / Pings */}
        <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]">
          {/* Warm ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-60px] rounded-full bg-[radial-gradient(circle,rgba(235,143,75,0.12)_0%,transparent_68%)]"
          />

          {/* Dashed Orbit Ring */}
          <div className="absolute inset-0 rounded-full border border-dashed border-[#3a3a3a]" />

          {/* Center Medallion: Morphs from Aldo portrait to RosetteMark */}
          <div className="relative z-10 w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] rounded-full flex items-center justify-center overflow-hidden border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.6)]">
            <img
              src="/assets/mux.png"
              alt="Akhmad Aldo"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                phase === "tools" ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            />
            <div
              className={`absolute inset-0 bg-[#f5f5f5] flex items-center justify-center transition-all duration-500 ${
                phase === "team" ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <RosetteMark size={44} />
            </div>
          </div>

          {/* 8 Orbiting Nodes */}
          {nodes.map((node, i) => {
            const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
            const radiusPct = 50;
            const left = 50 + Math.cos(angle) * radiusPct;
            const top = 50 + Math.sin(angle) * radiusPct;
            const isHighlighted = phase === "tools" && i === activeToolIdx;

            return (
              <div
                key={`${phase}-${node.name}`}
                style={{ left: `${left}%`, top: `${top}%` }}
                title={node.name}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] sm:w-[50px] sm:h-[50px] rounded-full flex items-center justify-center border transition-all duration-400 ${
                  isHighlighted
                    ? "bg-[#2a2a2a] border-[#6a6a6a] scale-110 shadow-[0_0_24px_rgba(255,255,255,0.12)] z-20"
                    : "bg-[#191919] border-[#2e2e2e] scale-100 z-10"
                }`}
              >
                {node.src ? (
                  <img
                    src={node.src}
                    alt={node.name}
                    className={`w-5 h-5 sm:w-6 sm:h-6 object-contain ${
                      phase === "team" ? "rounded-full" : ""
                    }`}
                  />
                ) : (
                  <span className="text-[11px] font-semibold text-[#acacac]">{node.name}</span>
                )}
              </div>
            );
          })}

          {/* Beat 4A Floating App Preview Cards (Desktop) */}
          {/* 1. GitHub PR Card (Right) */}
          <div
            className={`hidden lg:flex flex-col gap-2 absolute top-[6%] -right-[275px] w-[260px] rounded-[16px] bg-[#191919] border border-[#2e2e2e] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 ${
              phase === "tools" && previewStep >= 1
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] text-[#8f8f8f]">
                <GitPullRequest className="w-3.5 h-3.5 text-[#569d7b]" />
                PR #482
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#569d7b]/15 text-[#569d7b] border border-[#569d7b]/30">
                Merged
              </span>
            </div>
            <div className="text-[12.5px] font-medium text-[#f5f5f5] leading-snug">
              feat(token): native TOTP enclave bridge
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#8f8f8f]">
              <span className="text-[#569d7b]">All checks passed</span>
              <span>
                <span className="text-[#569d7b]">+312</span>{" "}
                <span className="text-[#e15f60]">-18</span>
              </span>
            </div>
          </div>

          {/* 2. Release Card (Left) */}
          <div
            className={`hidden lg:flex flex-col gap-2 absolute top-[12%] -left-[270px] w-[250px] rounded-[16px] bg-[#191919] border border-[#2e2e2e] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 ${
              phase === "tools" && previewStep >= 2
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] text-[#8f8f8f]">
                <Smartphone className="w-3.5 h-3.5 text-[#6699c4]" />
                Production Release
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#6699c4]/15 text-[#6699c4] border border-[#6699c4]/30">
                Live
              </span>
            </div>
            <div className="text-[12.5px] font-medium text-[#f5f5f5]">
              QLola Mobile by BRI · v4.8.2
            </div>
            <div className="text-[11px] text-[#8f8f8f]">
              iOS &amp; Android · 99.96% crash-free
            </div>
          </div>

          {/* 3. Security Module Table Card (Bottom Left) */}
          <div
            className={`hidden lg:flex flex-col gap-2 absolute bottom-[-16px] -left-[255px] w-[250px] rounded-[16px] bg-[#191919] border border-[#2e2e2e] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 ${
              phase === "tools" && previewStep >= 3
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8f8f8f] pb-1.5 border-b border-[#2e2e2e]">
              <FolderLock className="w-3.5 h-3.5 text-[#eb8f4b]" />
              <span>qlola &gt; packages &gt; security</span>
            </div>
            {["biometric.kt", "enclave.swift", "token.dart"].map((file) => (
              <div key={file} className="flex items-center justify-between text-[11.5px]">
                <span className="font-mono text-[#e0e0e0]">{file}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#569d7b]" />
              </div>
            ))}
            <div className="text-[10.5px] text-[#8f8f8f] pt-0.5">Verified · 3 modules</div>
          </div>

          {/* Beat 4B Floating Team Ping Pills (Desktop) */}
          {TEAM_PINGS.map((ping, idx) => {
            const visible = phase === "team" && idx < pingCount;
            return (
              <div
                key={ping.text}
                className={`hidden lg:flex items-center gap-2 absolute ${ping.pos} rounded-full bg-[#191919]/95 backdrop-blur-md border border-[#2e2e2e] px-3 py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.6)] whitespace-nowrap transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 ${
                  visible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-3 scale-95 pointer-events-none"
                }`}
              >
                <img
                  src="/assets/me.png"
                  alt="Teammate"
                  className="w-5 h-5 rounded-full object-cover border border-white/15"
                />
                <span className="text-[12px] text-[#e0e0e0]">
                  {ping.highlight ? (
                    <>
                      deploy to <span className="text-[#6699c4]">{ping.highlight}</span>
                    </>
                  ) : (
                    ping.text
                  )}
                </span>
                <span className="text-[10px] font-mono text-[#8f8f8f]">{ping.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
