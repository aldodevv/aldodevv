"use client";

import React from "react";
import { ArrowRight, Download } from "lucide-react";

export default function ClosingCtaSection() {
  return (
    <section
      id="closing-cta"
      className="relative w-full min-h-[78vh] sm:min-h-[86vh] flex flex-col items-center justify-center overflow-hidden bg-[#141418]"
      aria-label="Closing call to action"
    >
      {/* Atmospheric Horizon Backdrop */}
      <img
        src="/assets/horizon-cta.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-90"
      />

      {/* Subtle darkening wash for razor-sharp headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(16,16,16,0.22),rgba(16,16,16,0.58)_100%)]"
      />

      {/* Top vignette blending seamlessly from #101010 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32%] bg-[linear-gradient(to_bottom,#101010_0%,rgba(16,16,16,0.65)_48%,transparent_100%)]"
      />

      {/* Bottom vignette blending seamlessly into #1e1e1e footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(to_top,#1e1e1e_0%,rgba(30,30,30,0.72)_45%,transparent_100%)]"
      />

      {/* Centered Display Headline + Action */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <h2 className="font-display font-medium text-white text-[clamp(60px,9.5vw,116px)] leading-[0.9] tracking-[-0.03em] drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          Let&apos;s build
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <a
            href="https://linkedin.com/in/aldodevv"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 h-[50px] px-[30px] rounded-full bg-[#262523] hover:bg-[#33322f] text-white text-[15px] font-medium border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-[1px]"
          >
            <span>Get in touch</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="/AkhmadAldoSariResume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-[50px] px-6 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white/90 hover:text-white text-[14px] font-medium border border-white/15 transition-all duration-200 hover:-translate-y-[1px]"
          >
            <Download className="w-4 h-4" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
