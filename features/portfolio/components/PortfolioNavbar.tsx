"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Shield, Smartphone, Globe, Code2, Layers, Cpu } from "lucide-react";
import RosetteMark from "./RosetteMark";

type DropdownKey = "craft" | "work" | null;

const CRAFT_MENU = {
  platforms: [
    { label: "Flutter", desc: "Cross-platform mobile UI", href: "/#MobileCraft", icon: Smartphone },
    { label: "React Native", desc: "Enterprise JS/TS mobile", href: "/#MobileCraft", icon: Layers },
    { label: "Kotlin & Swift", desc: "Native bridge & enclaves", href: "/#MobileCraft", icon: Cpu },
    { label: "Next.js & React", desc: "High-speed web platforms", href: "/#Workspace", icon: Globe },
    { label: "Go & Node.js", desc: "APIs & backend services", href: "/#Workspace", icon: Code2 },
  ],
  capabilities: [
    { label: "Mobile Architecture", desc: "Clean state & modular packages", href: "/#Workspace" },
    { label: "Security & Crypto", desc: "Biometrics, TOTP, root checks", href: "/#Workspace" },
    { label: "Full-Stack Systems", desc: "Web, APIs & CI/CD automation", href: "/#TechStack" },
    { label: "Tech Stack Matrix", desc: "Full tools & IDE overview", href: "/tech-stack" },
  ],
  highlights: [
    { label: "QLola IB Token", desc: "Offline cryptographic OTP", href: "/#ProjectsGrid", icon: Shield },
    { label: "QLola Mobile BRI", desc: "Corporate banking at scale", href: "/#ProjectsGrid", icon: Smartphone },
  ],
};

const WORK_MENU = {
  projects: [
    { label: "All Experience", desc: "Full career timeline", href: "/experience" },
    { label: "QLola IB Token", desc: "Flutter · Kotlin · Swift", href: "/#ProjectsGrid" },
    { label: "QLola Mobile by BRI", desc: "React Native · TS", href: "/#ProjectsGrid" },
    { label: "QLola Web Platform", desc: "Next.js · Tailwind", href: "/#ProjectsGrid" },
  ],
  domains: [
    { label: "Banking & Fintech", color: "#e15f60", href: "/#ProjectsGrid" },
    { label: "Social Commerce", color: "#efb24a", href: "/#ProjectsGrid" },
    { label: "Consumer Media", color: "#e597b4", href: "/#ProjectsGrid" },
    { label: "MSME & Community", color: "#6699c4", href: "/#ProjectsGrid" },
    { label: "Enterprise Web", color: "#569d7b", href: "/#ProjectsGrid" },
  ],
  companies: [
    { label: "Bank Rakyat Indonesia", href: "/experience" },
    { label: "Spriicommerce (Simajji)", href: "/experience" },
    { label: "IDN Media", href: "/experience" },
    { label: "Panca Eka Wira Sanjaya", href: "/experience" },
  ],
};

export default function PortfolioNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiddenAtFooter, setHiddenAtFooter] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Fade navbar out cleanly when the footer enters view (matching skydive.com)
  useEffect(() => {
    if (!isHome) return;
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setHiddenAtFooter(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.08 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [isHome]);

  // Dismiss dropdowns on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  const scrollToSection = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-opacity duration-300 ease-out ${
        isHome && hiddenAtFooter ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Desktop: soft transparent scrim on home so galaxy glow breathes seamlessly to top edge */}
      <div
        className={
          isHome
            ? "bg-transparent lg:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,transparent_100%)]"
            : "bg-[#101010]/75 backdrop-blur-[12px] lg:bg-[linear-gradient(to_bottom,rgba(16,16,16,0.92)_55%,transparent_100%)] lg:backdrop-blur-none"
        }
      >
        <div className="mx-auto flex h-[64px] lg:h-[91px] items-center justify-between px-[var(--home-gutter)]">
          {/* Left: Brand Mark + Wordmark */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center gap-2.5 text-[#f5f5f5] hover:opacity-90 transition-opacity shrink-0"
          >
            <RosetteMark size={24} />
            <span className="font-display text-[19px] font-medium tracking-[-0.025em]">
              aldodevv
            </span>
          </Link>

          {/* Center: Floating Pill Nav (Desktop >= 1024px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-[#2e2e2e] bg-[#161616]/85 backdrop-blur-md px-1.5 py-1 relative"
            onMouseLeave={handleLeave}
          >
            {/* Craft Dropdown Trigger */}
            <button
              type="button"
              onMouseEnter={() => handleEnter("craft")}
              onClick={() => setOpenMenu(openMenu === "craft" ? null : "craft")}
              aria-expanded={openMenu === "craft"}
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
                openMenu === "craft"
                  ? "bg-[#242424] text-[#f5f5f5]"
                  : "text-[#acacac] hover:text-[#f5f5f5]"
              }`}
            >
              <span>Craft</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === "craft" ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Work Dropdown Trigger */}
            <button
              type="button"
              onMouseEnter={() => handleEnter("work")}
              onClick={() => setOpenMenu(openMenu === "work" ? null : "work")}
              aria-expanded={openMenu === "work"}
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
                openMenu === "work"
                  ? "bg-[#242424] text-[#f5f5f5]"
                  : "text-[#acacac] hover:text-[#f5f5f5]"
              }`}
            >
              <span>Work</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === "work" ? "rotate-180" : ""
                }`}
              />
            </button>

            {isHome ? (
              <button
                type="button"
                onClick={() => scrollToSection("PortfolioAbout")}
                className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors cursor-pointer"
              >
                About
              </button>
            ) : (
              <Link
                href="/about"
                className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors"
              >
                About
              </Link>
            )}

            {isHome ? (
              <button
                type="button"
                onClick={() => scrollToSection("TechStack")}
                className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors cursor-pointer"
              >
                Stack
              </button>
            ) : (
              <Link
                href="/tech-stack"
                className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors"
              >
                Stack
              </Link>
            )}

            <Link
              href="/blog"
              className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors"
            >
              Blog
            </Link>

            {/* Mega Menu Dropdown Panel */}
            {openMenu && (
              <div
                onMouseEnter={clearCloseTimer}
                onMouseLeave={handleLeave}
                className="animate-menu-in absolute left-1/2 top-[calc(100%+14px)] -translate-x-1/2 w-[660px] rounded-2xl border border-[#2e2e2e] bg-[#161616]/[0.98] backdrop-blur-xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] z-[60]"
              >
                {openMenu === "craft" ? (
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        Platforms
                      </div>
                      <ul className="space-y-1.5">
                        {CRAFT_MENU.platforms.map((item) => {
                          const Icon = item.icon;
                          return (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className="flex items-start gap-2.5 rounded-xl p-2 hover:bg-[#242424] transition-colors group"
                              >
                                <Icon className="w-4 h-4 mt-0.5 text-[#8f8f8f] group-hover:text-[#f5f5f5] shrink-0" />
                                <div>
                                  <div className="text-[13px] font-medium text-[#f5f5f5] leading-tight">
                                    {item.label}
                                  </div>
                                  <div className="text-[11.5px] text-[#8f8f8f] mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        Capabilities
                      </div>
                      <ul className="space-y-1.5">
                        {CRAFT_MENU.capabilities.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-xl p-2 hover:bg-[#242424] transition-colors"
                            >
                              <div className="text-[13px] font-medium text-[#f5f5f5] leading-tight">
                                {item.label}
                              </div>
                              <div className="text-[11.5px] text-[#8f8f8f] mt-0.5">
                                {item.desc}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        Highlights
                      </div>
                      <div className="space-y-2.5">
                        {CRAFT_MENU.highlights.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex flex-col gap-1.5 rounded-xl border border-[#2e2e2e] bg-[#202020] hover:bg-[#2a2a2a] p-3 transition-colors"
                            >
                              <div className="w-7 h-7 rounded-lg bg-[#2a2a2a] border border-[#3a3a3a] flex items-center justify-center text-[#f5f5f5]">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div className="text-[13px] font-medium text-[#f5f5f5]">
                                {item.label}
                              </div>
                              <div className="text-[11.5px] text-[#8f8f8f]">{item.desc}</div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        Projects
                      </div>
                      <ul className="space-y-1.5">
                        {WORK_MENU.projects.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-xl p-2 hover:bg-[#242424] transition-colors"
                            >
                              <div className="text-[13px] font-medium text-[#f5f5f5] leading-tight">
                                {item.label}
                              </div>
                              <div className="text-[11.5px] text-[#8f8f8f] mt-0.5">
                                {item.desc}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        By Domain
                      </div>
                      <ul className="space-y-1.5">
                        {WORK_MENU.domains.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-[#242424] transition-colors text-[13px] font-medium text-[#e0e0e0] hover:text-[#f5f5f5]"
                            >
                              <span
                                className="w-[7px] h-[7px] rounded-[2px] shrink-0"
                                style={{ backgroundColor: item.color }}
                              />
                              <span>{item.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8f8f8f] mb-3">
                        Companies
                      </div>
                      <ul className="space-y-1.5">
                        {WORK_MENU.companies.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center justify-between rounded-xl p-2 hover:bg-[#242424] transition-colors text-[13px] font-medium text-[#e0e0e0] hover:text-[#f5f5f5]"
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#5a5a5a]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Right: Resume + Primary White Pill CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href="/AkhmadAldoSariResume.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-[14px] font-medium text-[#acacac] hover:text-[#f5f5f5] transition-colors"
            >
              Resume
            </a>
            {isHome ? (
              <button
                type="button"
                onClick={() => scrollToSection("closing-cta")}
                className="btn-skydive-primary !h-[38px] !px-5 !text-[14px]"
              >
                Let&apos;s talk
              </button>
            ) : (
              <Link
                href="/#closing-cta"
                className="btn-skydive-primary !h-[38px] !px-5 !text-[14px]"
              >
                Let&apos;s talk
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full border border-[#2e2e2e] bg-[#191919] text-[#f5f5f5]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Sheet */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#2e2e2e] bg-[#161616]/95 backdrop-blur-xl px-[var(--home-gutter)] py-5 space-y-4 animate-menu-in">
          <div className="flex flex-col space-y-1">
            {[
              { label: "Home", id: "Hero", href: "/" },
              { label: "About", id: "PortfolioAbout", href: "/about" },
              { label: "Mobile Craft", id: "MobileCraft", href: "/#MobileCraft" },
              { label: "Workspace", id: "Workspace", href: "/#Workspace" },
              { label: "Tech Stack", id: "TechStack", href: "/tech-stack" },
              { label: "Experience", id: "ProjectsGrid", href: "/experience" },
            ].map((item) =>
              isHome ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#e0e0e0] hover:bg-[#242424] hover:text-[#f5f5f5]"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#e0e0e0] hover:bg-[#242424] hover:text-[#f5f5f5]"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#e0e0e0] hover:bg-[#242424] hover:text-[#f5f5f5]"
            >
              Blog
            </Link>
          </div>
          <div className="pt-3 border-t border-[#2e2e2e] flex items-center gap-3">
            <a
              href="/AkhmadAldoSariResume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-skydive-pill flex-1"
            >
              Resume
            </a>
            <a
              href="https://linkedin.com/in/aldodevv"
              target="_blank"
              rel="noreferrer"
              className="btn-skydive-primary flex-1"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
