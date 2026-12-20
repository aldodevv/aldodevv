"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";
import RosetteMark from "./RosetteMark";

export default function PortfolioFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="site-footer"
      className="relative w-full bg-[#1e1e1e] text-[#e0e0e0] pt-16 sm:pt-20 pb-10 px-[var(--home-gutter)]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_2fr] gap-12 pb-14">
          {/* Brand + Socials */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <RosetteMark size={28} />
              <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#f5f5f5]">
                aldodevv
              </span>
            </Link>
            <p className="text-[13.5px] leading-relaxed text-[#8f8f8f] max-w-[260px]">
              Mobile &amp; web software engineer focused on fast, reliable, and human-centered
              products.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/aldodevv"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-[#2e2e2e] bg-[#262626] hover:bg-[#323232] hover:text-white text-[#acacac] flex items-center justify-center transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/aldodevv"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-[#2e2e2e] bg-[#262626] hover:bg-[#323232] hover:text-white text-[#acacac] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/aldodevv"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#2e2e2e] bg-[#262626] hover:bg-[#323232] hover:text-white text-[#acacac] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/tech-stack" className="hover:text-white transition-colors">
                    Tech Stack
                  </Link>
                </li>
                <li>
                  <Link href="/experience" className="hover:text-white transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-4">
                Projects
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="https://play.google.com/store/search?q=qlola+ib+token&c=apps"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    QLola IB Token
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=id.co.bri.qlola"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    QLola Mobile BRI
                  </a>
                </li>
                <li>
                  <a
                    href="https://qlola.bri.co.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    QLola Web
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.idn.media/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    IDN Media
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="https://github.com/aldodevv"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/aldodevv"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/aldodevv"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="/AkhmadAldoSariResume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark Centerpiece */}
        <div className="py-4 sm:py-8 overflow-hidden select-none" aria-hidden="true">
          <div className="font-display font-medium text-[#f5f5f5] text-[clamp(4rem,17vw,14.5rem)] leading-[0.86] tracking-[-0.045em] text-center">
            aldodevv
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="pt-6 border-t border-[#2e2e2e] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#8f8f8f]">
          <div>© 2026 Akhmad Aldo Sari</div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-2.5 py-1 rounded-full border border-[#2e2e2e] bg-[#242424] text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#acacac]">
              Mobile · Web
            </span>
            <span className="px-2.5 py-1 rounded-full border border-[#2e2e2e] bg-[#242424] text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#acacac]">
              Depok, ID
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#acacac] hover:text-white transition-colors cursor-pointer pl-2"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
