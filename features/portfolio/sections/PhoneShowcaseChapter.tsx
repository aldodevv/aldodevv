"use client";

import React, { useCallback, useRef, useState } from "react";
import { ArrowRight, ShieldCheck, CheckCircle2, FileCode2, Lock, Smartphone, GitBranch, Zap } from "lucide-react";
import { useStickyProgress } from "../hooks/useScrollProgress";

type ChannelIndex = 0 | 1 | 2;

const CHANNEL_PILLS: { label: string; targetProgress: number }[] = [
  { label: "Flutter", targetProgress: 0.08 },
  { label: "React Native", targetProgress: 0.27 },
  { label: "Native Bridge", targetProgress: 0.44 },
];

const NOTIFICATIONS = [
  {
    id: "token",
    title: "QLola IB Token",
    time: "2m ago",
    body: "Offline TOTP verified via Secure Enclave",
    color: "#569d7b",
    icon: ShieldCheck,
    threshold: 0.58,
  },
  {
    id: "mobile",
    title: "QLola Mobile BRI",
    time: "18m ago",
    body: "Corporate approval flow passed 99.96% SLA",
    color: "#6699c4",
    icon: Smartphone,
    threshold: 0.68,
  },
  {
    id: "cicd",
    title: "Release Pipeline",
    time: "1h ago",
    body: "Signed Android AAB & iOS IPA ready to ship",
    color: "#eb8f4b",
    icon: GitBranch,
    threshold: 0.78,
  },
  {
    id: "web",
    title: "Next.js Platform",
    time: "3h ago",
    body: "Production build live · 0 runtime regressions",
    color: "#e597b4",
    icon: Zap,
    threshold: 0.88,
  },
];

export default function PhoneShowcaseChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"channels" | "lockscreen">("channels");
  const [channelIdx, setChannelIdx] = useState<ChannelIndex>(0);
  const [notifCount, setNotifCount] = useState(0);

  const handleProgress = useCallback((p: number) => {
    const nextPhase = p >= 0.52 ? "lockscreen" : "channels";
    setPhase((prev) => (prev === nextPhase ? prev : nextPhase));

    let nextChannel: ChannelIndex = 0;
    if (p >= 0.36) nextChannel = 2;
    else if (p >= 0.18) nextChannel = 1;
    setChannelIdx((prev) => (prev === nextChannel ? prev : nextChannel));

    let count = 0;
    for (const n of NOTIFICATIONS) {
      if (p >= n.threshold) count++;
    }
    setNotifCount((prev) => (prev === count ? prev : count));
  }, []);

  useStickyProgress(sectionRef, handleProgress);

  const scrollToBeat = (targetProgress: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + total * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="MobileCraft"
      ref={sectionRef}
      className="relative w-full h-[340vh] bg-[#101010]"
      aria-label="Mobile engineering showcase"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="mx-auto max-w-[1200px] h-full px-[var(--home-gutter)] grid grid-cols-1 lg:grid-cols-[440px_1fr] items-center gap-6 lg:gap-12 pt-16 lg:pt-0">
          {/* Left Column: Crossfading Narrative */}
          <div className="relative min-h-[210px] lg:min-h-[260px] flex items-center">
            {/* Beat 2A: Native Craft */}
            <div
              className={`absolute inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                phase === "channels"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-5 pointer-events-none"
              }`}
            >
              <h3 className="font-display font-medium text-[28px] sm:text-[32px] leading-[1.19] tracking-[-0.015em] text-[#f5f5f5]">
                Native craft, every platform
              </h3>

              {/* 3 Interactive Platform Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {CHANNEL_PILLS.map((pill, idx) => {
                  const active = channelIdx === idx;
                  return (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={() => scrollToBeat(pill.targetProgress)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#2a2a2a] border-[#5a5a5a] text-[#f5f5f5]"
                          : "bg-[#191919] border-[#2e2e2e] text-[#8f8f8f] hover:text-[#e0e0e0]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#acacac] max-w-[400px]">
                Architecting production mobile apps across Flutter, React Native, Kotlin, and Swift.
                One seamless experience, native speed on every device.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => scrollToSection("ProjectsGrid")}
                  className="btn-skydive-pill"
                >
                  <span>View experience</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Beat 2B: Reliability */}
            <div
              className={`absolute inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                phase === "lockscreen"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5 pointer-events-none"
              }`}
            >
              <h3 className="font-display font-medium text-[28px] sm:text-[32px] leading-[1.19] tracking-[-0.015em] text-[#f5f5f5]">
                Reliability that never sleeps
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#acacac] max-w-[400px]">
                From offline cryptographic OTP tokens to high-traffic corporate banking releases.
                Systems engineered to stay fast, guarded, and resilient around the clock.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => scrollToSection("Workspace")}
                  className="btn-skydive-pill"
                >
                  <span>Explore architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Matte Dark iPhone Hardware Mockup */}
          <div className="relative flex justify-center lg:justify-end items-end h-[430px] sm:h-[520px] lg:h-[680px]">
            <div className="relative w-[290px] sm:w-[330px] lg:w-[348px] h-[590px] sm:h-[650px] lg:h-[690px] translate-y-[140px] sm:translate-y-[110px] lg:translate-y-[70px] rounded-[48px] bg-[#141414] border-[6px] border-[#2c2c2c] shadow-[0_30px_80px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[96px] h-[26px] rounded-full bg-black z-30 flex items-center justify-end pr-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1a1a2e] border border-[#2a2a3f]" />
              </div>

              {/* Status Bar */}
              <div className="absolute top-3.5 inset-x-7 flex items-center justify-between text-[11px] font-semibold text-[#f5f5f5]/90 z-20">
                <span>9:41</span>
                <span className="flex items-center gap-1.5 text-[10px] text-[#f5f5f5]/80">
                  <span>5G</span>
                  <span className="w-4 h-2 rounded-[2px] border border-white/60 inline-block relative">
                    <span className="absolute inset-[1px] right-[2px] bg-white rounded-[1px]" />
                  </span>
                </span>
              </div>

              {/* Screen 0: Flutter — QLola IB Token */}
              <div
                className={`absolute inset-0 pt-14 px-5 flex flex-col bg-[#111214] transition-all duration-500 ${
                  phase === "channels" && channelIdx === 0
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#1c2635] border border-white/10 flex items-center justify-center">
                      <Lock className="w-4 h-4 text-[#6699c4]" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-[#f5f5f5]">QLola IB Token</div>
                      <div className="text-[11px] text-[#569d7b]">Enclave Active</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#569d7b]/15 text-[#569d7b] border border-[#569d7b]/30">
                    FLUTTER
                  </span>
                </div>

                {/* Token Display Card */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#181b20] p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#8f8f8f]">
                    <span>One-Time Challenge Code</span>
                    <span className="font-mono text-[#eb8f4b]">24s</span>
                  </div>
                  <div className="font-mono text-[30px] tracking-[0.22em] text-center font-semibold text-[#f5f5f5] py-1">
                    482 910
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-[linear-gradient(90deg,#6699c4,#569d7b)]" />
                  </div>
                </div>

                {/* Chat-like verification thread */}
                <div className="mt-4 space-y-2.5">
                  <div className="self-end ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#2ca3fd] text-white px-3.5 py-2 text-[12px] leading-snug">
                    Authorize corporate payroll batch #904
                  </div>
                  <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#232529] text-[#e0e0e0] px-3.5 py-2 text-[12px] leading-snug flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#569d7b] shrink-0" />
                    <span>Signed offline with hardware keystore.</span>
                  </div>
                  {/* Typing dots */}
                  <div className="inline-flex items-center gap-1 rounded-2xl bg-[#232529] px-3 py-2">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="w-1.5 h-1.5 rounded-full bg-[#acacac]"
                        style={{ animation: `typing-dot 1.2s ease-in-out ${dot * 0.16}s infinite` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Screen 1: React Native — QLola Mobile Feed */}
              <div
                className={`absolute inset-0 pt-14 px-5 flex flex-col bg-[#141416] transition-all duration-500 ${
                  phase === "channels" && channelIdx === 1
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="pb-3 border-b border-white/10">
                  <div className="text-[14px] font-semibold text-[#f5f5f5]"># qlola-mobile</div>
                  <div className="text-[11px] text-[#8f8f8f]">React Native · TypeScript · Native Bridge</div>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-2.5">
                    <img
                      src="/assets/mux.png"
                      alt="Aldo"
                      className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0"
                    />
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[12.5px] font-semibold text-[#f5f5f5]">Aldo</span>
                        <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#2a2a2a] text-[#acacac]">
                          DEV
                        </span>
                        <span className="text-[10px] text-[#8f8f8f]">9:14 AM</span>
                      </div>
                      <p className="text-[12px] leading-relaxed text-[#e0e0e0]">
                        Release candidate green. 34 enterprise banking flows verified on iOS &amp; Android.
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#222528] border border-white/10 text-[10.5px] text-[#e0e0e0]">
                          ✅ 99.96%
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#222528] border border-white/10 text-[10.5px] text-[#e0e0e0]">
                          🔒 Enclave OK
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#262b33] border border-white/10 flex items-center justify-center text-[11px] font-semibold text-[#6699c4] shrink-0">
                      QA
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12.5px] font-semibold text-[#f5f5f5]">QA Lead</span>
                        <span className="text-[10px] text-[#8f8f8f]">9:18 AM</span>
                      </div>
                      <p className="text-[12px] text-[#acacac] mt-0.5">
                        Smooth 60fps across all transaction sheets. Approved for rollout 🚀
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen 2: Native Bridge — Release Recap Sheet */}
              <div
                className={`absolute inset-0 pt-14 px-5 flex flex-col bg-[#121214] transition-all duration-500 ${
                  phase === "channels" && channelIdx === 2
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="text-[12px] text-[#6699c4] pb-2 border-b border-white/10">
                  &lt; Releases
                </div>
                <div className="mt-3 space-y-1">
                  <div className="text-[15px] font-semibold text-[#f5f5f5] leading-snug">
                    QLola v4.8 Release Recap
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#8f8f8f]">
                    <span>From: Akhmad Aldo · To: Squad</span>
                    <span>9:02 AM</span>
                  </div>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-[#acacac]">
                  Native Kotlin &amp; Swift bridges updated for hardware-backed biometrics and screenshot hardening.
                </p>

                <div className="mt-4 rounded-xl border border-white/10 bg-[#1c1c1f] p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e15f60]/15 border border-[#e15f60]/30 flex items-center justify-center shrink-0">
                    <FileCode2 className="w-5 h-5 text-[#e15f60]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-medium text-[#f5f5f5] truncate">
                      qlola-release-signed.aab
                    </div>
                    <div className="text-[10.5px] text-[#8f8f8f]">18.4 MB · SHA-256 verified</div>
                  </div>
                </div>
              </div>

              {/* Screen 3: iOS Lock Screen + 4 Sequential Frosted Notifications */}
              <div
                className={`absolute inset-0 pt-16 px-4 flex flex-col bg-[radial-gradient(ellipse_90%_55%_at_50%_18%,rgba(235,143,75,0.22),transparent_60%),radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(102,153,196,0.18),transparent_65%),#0f1116] transition-all duration-500 ${
                  phase === "lockscreen"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[1.03] pointer-events-none"
                }`}
              >
                <div className="text-center">
                  <div className="text-[12px] font-medium text-white/75 tracking-wide">
                    Sunday, December 20
                  </div>
                  <div className="font-display font-medium text-[54px] leading-none tracking-[-0.03em] text-white mt-1">
                    9:41
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {NOTIFICATIONS.map((item, idx) => {
                    const Icon = item.icon;
                    const visible = idx < notifCount;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-[16px] bg-[#1c1c1e]/80 backdrop-blur-md border border-white/10 p-3 flex items-start gap-2.5 transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          visible
                            ? "opacity-100 translate-y-0 scale-100"
                            : "opacity-0 translate-y-4 scale-[0.96]"
                        }`}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-white/10"
                          style={{ backgroundColor: `${item.color}26` }}
                        >
                          <Icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11.5px] font-semibold text-[#f5f5f5] truncate">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-[#8f8f8f] shrink-0">
                              {item.time}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#cfcfcf] leading-snug mt-0.5">
                            {item.body}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Fade Mask merging phone seamlessly into #101010 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(to_top,#101010_18%,rgba(16,16,16,0.85)_52%,transparent_100%)] z-20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
