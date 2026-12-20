"use client";

import React from "react";
import { ShieldCheck, Gauge } from "lucide-react";
import { techStack } from "../constants/techStack";

interface MarqueeCard {
  id: string;
  label: string;
  color: string;
  summary: string;
  items: { name: string; image?: string }[];
  icon?: React.ReactNode;
}

const CATEGORY_COLORS = ["#eb8f4b", "#6699c4", "#e597b4", "#569d7b"];

const MARQUEE_CARDS: MarqueeCard[] = [
  ...techStack.map((cat, idx) => ({
    id: cat.title,
    label: cat.title,
    color: CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
    summary:
      idx === 0
        ? "Strong typing and multi-platform fluency across mobile, backend, and web runtimes."
        : idx === 1
        ? "Production-tested UI and server frameworks powering banking and consumer platforms."
        : idx === 2
        ? "Daily engineering environments tuned for rapid debugging, profiling, and design handoff."
        : "Structured collaboration tools for sprint delivery, documentation, and squad alignment.",
    items: cat.items.slice(0, 6),
  })),
  {
    id: "security",
    label: "Security & Cryptography",
    color: "#e15f60",
    summary:
      "Hardening mobile banking apps with offline TOTP, hardware-backed biometrics, root/jailbreak detection, and screenshot prevention.",
    icon: <ShieldCheck className="w-4 h-4 text-[#e15f60]" />,
    items: [
      { name: "Offline OTP" },
      { name: "Biometrics" },
      { name: "Keystore / Enclave" },
      { name: "Anti-Tamper" },
    ],
  },
  {
    id: "performance",
    label: "Performance & Craft",
    color: "#efb24a",
    summary:
      "Delivering 60fps interaction budgets, predictable state management, and zero unnecessary abstractions from prototype to production.",
    icon: <Gauge className="w-4 h-4 text-[#efb24a]" />,
    items: [
      { name: "Clean Architecture" },
      { name: "60fps Motion" },
      { name: "CI/CD Pipelines" },
      { name: "Core Web Vitals" },
    ],
  },
];

function MarqueeCardItem({ card }: { card: MarqueeCard }) {
  return (
    <div className="w-[320px] sm:w-[360px] min-h-[250px] shrink-0 snap-start rounded-[18px] bg-[#191919] border border-[#2e2e2e] p-6 flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className="w-[7px] h-[7px] rounded-[2px] shrink-0"
              style={{ backgroundColor: card.color }}
            />
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f]">
              {card.label}
            </span>
          </div>
          {card.icon}
        </div>
        <p className="text-[14px] leading-[1.55] text-[#acacac]">{card.summary}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {card.items.map((item) => (
          <span
            key={item.name}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#222222] border border-[#2e2e2e] px-2.5 py-1 text-[11.5px] font-medium text-[#e0e0e0]"
          >
            {item.image && (
              <img src={item.image} alt={item.name} className="w-3.5 h-3.5 object-contain" />
            )}
            <span>{item.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProfileMarqueeSection() {
  return (
    <section id="ProfileShowcase" className="relative w-full bg-[#101010] pt-8 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-[var(--home-gutter)]">
        <h2 className="font-display font-medium text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.015em] text-[#f5f5f5] mb-10">
          Craft, stack &amp; perspective
        </h2>

        {/* Featured 2-Column Editorial Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-[290px_1fr] lg:grid-cols-[330px_1fr] gap-8 lg:gap-12 items-center rounded-[24px] bg-[#161616] border border-[#2e2e2e] p-6 sm:p-8 mb-14">
          <div className="w-full aspect-[4/4.4] rounded-[16px] overflow-hidden bg-[#202020] border border-[#2e2e2e]">
            <img
              src="/assets/mux.png"
              alt="Akhmad Aldo Sari"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between gap-8">
            <blockquote className="font-display font-medium text-[21px] sm:text-[26px] leading-[1.38] tracking-[-0.01em] text-[#acacac]">
              &ldquo;My focus has never been just writing code that compiles.{" "}
              <span className="text-[#f5f5f5]">
                It&rsquo;s turning complex enterprise banking and consumer workflows into fast,
                secure, human-centered products
              </span>{" "}
              that stay effortless to use at scale and clean for teams to evolve.&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-end justify-between gap-4 pt-5 border-t border-[#2e2e2e]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[15px] font-medium text-[#f5f5f5]">
                    Akhmad Aldo Sari
                  </span>
                  <span className="text-[12px] text-[#8f8f8f]">Software Engineer</span>
                </div>
                <div className="text-[13px] text-[#8f8f8f] mt-1">
                  Depok, Indonesia · Universitas Bina Sarana Informatika
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#202020] border border-[#2e2e2e] text-[12px] font-medium text-[#e0e0e0]">
                <span className="w-2 h-2 rounded-full bg-[#569d7b]" />
                <span>BRI · QLola Ecosystem</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Marquee Strip (Desktop infinite marquee, Mobile swipe snap) */}
      <div className="w-full">
        {/* Desktop */}
        <div className="hidden sm:block w-full overflow-hidden">
          <div className="flex gap-4 w-max animate-marquee px-2">
            {MARQUEE_CARDS.map((card) => (
              <MarqueeCardItem key={`a-${card.id}`} card={card} />
            ))}
            {MARQUEE_CARDS.map((card) => (
              <MarqueeCardItem key={`b-${card.id}`} card={card} />
            ))}
          </div>
        </div>

        {/* Mobile horizontal snap track */}
        <div className="flex sm:hidden gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-pl-[16px] px-[16px] scrollbar-none">
          {MARQUEE_CARDS.map((card) => (
            <MarqueeCardItem key={`m-${card.id}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
