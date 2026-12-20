"use client";

import React, { useCallback, useRef, useState } from "react";
import { ArrowRight, Folder, FileCode2, FileText, CheckCircle2, Terminal } from "lucide-react";
import { useStickyProgress } from "../hooks/useScrollProgress";

const REPO_FILES = [
  { name: "native-bridge/", type: "folder", color: "#6699c4" },
  { name: "totp_engine.dart", type: "code", color: "#6699c4" },
  { name: "biometric.kt", type: "code", color: "#e597b4" },
  { name: "enclave.swift", type: "code", color: "#eb8f4b" },
  { name: "dashboard.tsx", type: "code", color: "#569d7b" },
  { name: "gateway.go", type: "code", color: "#6699c4" },
  { name: "tokens.css", type: "code", color: "#efb24a" },
  { name: "architecture.pdf", type: "doc", color: "#e15f60" },
];

const STANDARDS = [
  { text: "Hardware-backed TOTP & biometrics", badge: "CORE", badgeColor: "#569d7b" },
  { text: "Clean modular architecture per feature", badge: "NEW", badgeColor: "#569d7b" },
  { text: "60fps animations & zero layout jank", badge: null, badgeColor: "" },
  { text: "Automated unit & integration checks", badge: null, badgeColor: "" },
  { text: "Strict root / jailbreak hardening", badge: null, badgeColor: "" },
];

export default function EngineeringWorkspaceChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [beat, setBeat] = useState<"computer" | "learning">("computer");
  const [showFiles, setShowFiles] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [showStandards, setShowStandards] = useState(false);

  const handleProgress = useCallback((p: number) => {
    const nextBeat = p >= 0.5 ? "learning" : "computer";
    setBeat((prev) => (prev === nextBeat ? prev : nextBeat));

    const nextFiles = p >= 0.16 && p < 0.5;
    setShowFiles((prev) => (prev === nextFiles ? prev : nextFiles));

    const nextTerm = p >= 0.56;
    setShowTerminal((prev) => (prev === nextTerm ? prev : nextTerm));

    const nextStd = p >= 0.72;
    setShowStandards((prev) => (prev === nextStd ? prev : nextStd));
  }, []);

  useStickyProgress(sectionRef, handleProgress);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="Workspace"
      ref={sectionRef}
      className="relative w-full h-[340vh] bg-[#101010]"
      aria-label="Engineering workspace and standards"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="mx-auto max-w-[1200px] h-full px-[var(--home-gutter)] grid grid-cols-1 lg:grid-cols-[420px_1fr] items-center gap-8 lg:gap-12 pt-16 lg:pt-0">
          {/* Left Column */}
          <div className="relative min-h-[200px] lg:min-h-[260px] flex items-center">
            {/* Beat 3A */}
            <div
              className={`absolute inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                beat === "computer"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-5 pointer-events-none"
              }`}
            >
              <h3 className="font-display font-medium text-[28px] sm:text-[32px] leading-[1.19] tracking-[-0.015em] text-[#f5f5f5]">
                Full-stack ownership, end to end
              </h3>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#acacac] max-w-[390px]">
                From Flutter &amp; React Native clients and native Kotlin/Swift bridges to Next.js
                web platforms and Go/Node.js services — shipping complete systems independently.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => scrollTo("TechStack")}
                  className="btn-skydive-pill"
                >
                  <span>See tech orbit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Beat 3B */}
            <div
              className={`absolute inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                beat === "learning"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5 pointer-events-none"
              }`}
            >
              <h3 className="font-display font-medium text-[28px] sm:text-[32px] leading-[1.19] tracking-[-0.015em] text-[#f5f5f5]">
                Engineering that compounds with your team
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#acacac] max-w-[390px]">
                Every pull request leaves the codebase cleaner, safer, and easier for the next
                engineer to ship on top of.
              </p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#8f8f8f] max-w-[390px]">
                Predictable state, strict security policies, and clear performance budgets baked
                in from day one.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => scrollTo("ProfileShowcase")}
                  className="btn-skydive-pill"
                >
                  <span>Read profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Skydive-style Web Workspace Card + Floating Sub-windows */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[640px] min-h-[380px] sm:min-h-[440px] rounded-[20px] bg-[#191919] border border-[#2e2e2e] p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              {/* Top Thread Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#2e2e2e]">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/mux.png"
                    alt="Akhmad Aldo"
                    className="w-9 h-9 rounded-full object-cover border border-white/15"
                  />
                  <div>
                    <div className="text-[14px] font-medium text-[#f5f5f5] leading-tight">
                      Akhmad Aldo
                    </div>
                    <div className="text-[12px] text-[#8f8f8f]">
                      Mobile &amp; Web Engineer
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#569d7b]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#569d7b]" />
                  Production ready
                </span>
              </div>

              {/* Beat 3A Thread Content */}
              <div
                className={`mt-5 space-y-4 transition-all duration-400 ${
                  beat === "computer"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-3 pointer-events-none absolute inset-x-6 top-[72px]"
                }`}
              >
                <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#2a2a2a] border border-white/5 px-4 py-2.5 text-[13.5px] text-[#f5f5f5]">
                  Ship the offline token module with native biometric checks for both Android and iOS.
                </div>

                <div className="max-w-[86%] rounded-2xl rounded-bl-sm bg-[#202020] border border-[#2e2e2e] px-4 py-3 text-[13.5px] leading-relaxed text-[#e0e0e0]">
                  Done — wired the Flutter client to custom Kotlin &amp; Swift platform channels using
                  hardware-backed enclaves, and organized the package layout cleanly.
                </div>
              </div>

              {/* Beat 3B Thread Content */}
              <div
                className={`mt-5 space-y-4 transition-all duration-400 ${
                  beat === "learning"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3 pointer-events-none absolute inset-x-6 top-[72px]"
                }`}
              >
                <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-[#2a2a2a] border border-white/5 px-4 py-2.5 text-[13.5px] text-[#f5f5f5]">
                  Run full coverage on the enclave crypto package and lock down our release standards.
                </div>

                <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#202020] border border-[#2e2e2e] px-4 py-3 text-[13.5px] leading-relaxed text-[#e0e0e0]">
                  Tests are green with 100% enclave coverage. I also captured the core security and
                  architecture guardrails for the squad.
                </div>
              </div>

              {/* Floating File Explorer Window (Beat 3A) */}
              <div
                className={`absolute right-2 sm:-right-6 -bottom-6 sm:-bottom-8 w-[92%] sm:w-[440px] rounded-[16px] bg-[#161616] border border-[#2e2e2e] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
                  showFiles
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.95] pointer-events-none"
                }`}
              >
                <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#2e2e2e] bg-[#1b1b1b]">
                  <div className="flex items-center gap-2 text-[11.5px] font-medium">
                    <span className="px-2 py-0.5 rounded-md bg-[#2a2a2a] text-[#f5f5f5]">
                      This repo
                    </span>
                    <span className="px-2 py-0.5 text-[#8f8f8f]">All modules</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#8f8f8f]">8 items</div>
                </div>
                <div className="grid grid-cols-4 gap-2.5 p-3.5">
                  {REPO_FILES.map((file) => (
                    <div
                      key={file.name}
                      className="flex flex-col items-center gap-1.5 rounded-lg p-1.5 hover:bg-[#222222] transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#202020] border border-[#2e2e2e] flex items-center justify-center">
                        {file.type === "folder" ? (
                          <Folder className="w-4 h-4" style={{ color: file.color }} />
                        ) : file.type === "doc" ? (
                          <FileText className="w-4 h-4" style={{ color: file.color }} />
                        ) : (
                          <FileCode2 className="w-4 h-4" style={{ color: file.color }} />
                        )}
                      </div>
                      <span className="text-[9.5px] text-[#acacac] truncate w-full text-center font-mono">
                        {file.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Terminal Window (Beat 3B Bottom-Left) */}
              <div
                className={`absolute left-2 sm:-left-6 -bottom-10 sm:-bottom-8 w-[88%] sm:w-[320px] rounded-[14px] bg-[#111113] border border-[#2e2e2e] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
                  showTerminal
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.95] pointer-events-none"
                }`}
              >
                <div className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1d] border-b border-[#2e2e2e]">
                  <Terminal className="w-3.5 h-3.5 text-[#8f8f8f]" />
                  <span className="text-[11px] font-mono text-[#acacac]">aldo — Terminal</span>
                </div>
                <div className="p-3.5 font-mono text-[11px] leading-[1.65] text-[#d4d4d4]">
                  <div>
                    <span className="text-[#569d7b]">aldo:~/qlola</span>{" "}
                    <span className="text-[#8f8f8f]">$</span> flutter test --coverage
                  </div>
                  <div className="text-[#8f8f8f]">Running 48 security &amp; UI tests...</div>
                  <div>
                    <span className="text-[#569d7b]">✓</span>{" "}
                    <span className="text-[#eb8f4b]">enclave_crypto (100%)</span>
                  </div>
                  <div>
                    <span className="text-[#569d7b]">✓</span> biometric_channel (98.4%)
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[#569d7b]">All checks passed</span>
                    <span className="inline-block w-[6px] h-[13px] bg-[#f5f5f5] animate-terminal-caret" />
                  </div>
                </div>
              </div>

              {/* Floating Engineering Standards Panel (Beat 3B Bottom-Right) */}
              <div
                className={`hidden sm:block absolute -right-5 -bottom-12 w-[310px] rounded-[14px] bg-[#161618] border border-[#2e2e2e] shadow-[0_26px_64px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 ${
                  showStandards
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.95] pointer-events-none"
                }`}
              >
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#1c1c1f] border-b border-[#2e2e2e]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e15f60]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#efb24a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#569d7b]" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f]">
                    Engineering Standards
                  </span>
                </div>
                <ul className="p-3.5 space-y-2.5">
                  {STANDARDS.map((rule) => (
                    <li
                      key={rule.text}
                      className="flex items-center justify-between gap-2 text-[11.5px] text-[#e0e0e0]"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#569d7b] shrink-0" />
                        <span className="truncate">{rule.text}</span>
                      </span>
                      {rule.badge && (
                        <span
                          className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#569d7b]/15 text-[#569d7b] border border-[#569d7b]/30 shrink-0"
                        >
                          {rule.badge}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
