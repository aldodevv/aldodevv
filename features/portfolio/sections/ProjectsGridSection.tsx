"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Plus, ArrowUpRight } from "lucide-react";
import { workExperiences } from "../constants/workExperience";
import RosetteMark from "../components/RosetteMark";
import { useElementRevealProgress } from "../hooks/useScrollProgress";

export default function ProjectsGridSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  useElementRevealProgress(gridRef);

  const scrollToContact = () => {
    const el = document.getElementById("closing-cta");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="ProjectsGrid"
      className="relative w-full bg-[#101010] py-[96px] sm:py-[120px] px-[var(--home-gutter)]"
    >
      {/* Secondary anchor for legacy #WorkExperience links */}
      <div id="WorkExperience" className="absolute -top-20 left-0 h-px w-px pointer-events-none" />

      <div className="mx-auto max-w-[1200px]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-[540px]">
            <h2 className="font-display font-medium text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.015em] text-[#f5f5f5]">
              Shipped products &amp; experience
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.55] text-[#acacac]">
              Production apps and platforms built for enterprise banking, social commerce,
              and high-traffic consumer ecosystems.
            </p>
          </div>

          <Link href="/experience" className="btn-skydive-pill self-start sm:self-auto shrink-0">
            <span>All experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4x2 Scroll-Scrubbed Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {workExperiences.map((item, idx) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              data-reveal-card
              data-reveal-delay={(idx % 4) * 0.4}
              style={{
                transform: "translate3d(0, calc((1 - var(--tp, 1)) * 26px), 0)",
                opacity: "var(--tp, 1)",
              }}
              className="group relative rounded-[18px] bg-[#202020] hover:bg-[#2a2a2a] border border-[#2e2e2e] p-[20px] min-h-[234px] flex flex-col justify-between transition-colors duration-200 will-change-[opacity,transform]"
            >
              <div>
                {/* Top row: project icon + subtle plus/arrow */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-[40px] h-[40px] rounded-[11px] bg-[#161616] border border-[#2e2e2e] overflow-hidden flex items-center justify-center p-1 shrink-0">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-full h-full object-contain rounded-[7px]"
                    />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#5a5a5a] group-hover:text-[#f5f5f5] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-all shrink-0" />
                </div>

                {/* Title + Period + Description */}
                <h3 className="font-display font-medium text-[16px] leading-snug text-[#f5f5f5]">
                  {item.title}
                </h3>
                <div className="text-[11.5px] font-mono text-[#8f8f8f] mt-0.5 mb-2">
                  {item.period}
                </div>
                <p className="text-[13px] leading-[1.5] text-[#acacac] line-clamp-3">
                  {item.description}
                </p>
              </div>

              {/* Bottom row: circular dark tech badges */}
              <div className="flex items-center -space-x-1.5 pt-4">
                {item.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    title={tech.name}
                    className="w-7 h-7 rounded-full bg-[#161616] border border-[#2e2e2e] flex items-center justify-center"
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-3.5 h-3.5 object-contain"
                    />
                  </span>
                ))}
              </div>
            </a>
          ))}

          {/* 8th Card: Start a Project CTA */}
          <button
            type="button"
            onClick={scrollToContact}
            data-reveal-card
            data-reveal-delay="1.2"
            style={{
              transform: "translate3d(0, calc((1 - var(--tp, 1)) * 26px), 0)",
              opacity: "var(--tp, 1)",
            }}
            className="group relative rounded-[18px] bg-[#191919] hover:bg-[#242424] border border-dashed border-[#3a3a3a] hover:border-[#5a5a5a] p-[20px] min-h-[234px] flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer will-change-[opacity,transform]"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-[40px] h-[40px] rounded-[11px] bg-[#242424] border border-[#3a3a3a] flex items-center justify-center shrink-0">
                  <RosetteMark size={24} />
                </div>
                <Plus className="w-4 h-4 text-[#8f8f8f] group-hover:text-[#f5f5f5] group-hover:rotate-90 transition-all shrink-0" />
              </div>

              <h3 className="font-display font-medium text-[16px] leading-snug text-[#f5f5f5]">
                Start a project together
              </h3>
              <p className="text-[13px] leading-[1.5] text-[#acacac] mt-2">
                Available for high-impact mobile, native bridge, and full-stack web engineering
                collaborations.
              </p>
            </div>

            <div className="pt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#e0e0e0] group-hover:text-white">
              <span>Let&apos;s talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
