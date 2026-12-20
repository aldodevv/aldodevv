"use client";

import { useEffect, useSyncExternalStore, RefObject } from "react";

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  const t = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return lerp(outMin, outMax, t);
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

/**
 * Tracks scroll progress (0..1) through a tall sticky section.
 * Calls `onUpdate(progress)` inside requestAnimationFrame for zero-jank
 * direct DOM/CSS-var writes without triggering 60fps React re-renders.
 */
export function useStickyProgress(
  ref: RefObject<HTMLElement | null>,
  onUpdate?: (progress: number) => void
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !onUpdate) return;

    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / totalScrollable, 0, 1);
      onUpdate(progress);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, onUpdate]);
}

/**
 * Writes a normalized `--tp` CSS custom property (0..1) onto each matched child
 * card element as it scrolls into view — matching skydive.com's template card reveal.
 */
export function useElementRevealProgress(
  containerRef: RefObject<HTMLElement | null>,
  selector = "[data-reveal-card]"
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(container.querySelectorAll<HTMLElement>(selector));

    if (reduced) {
      cards.forEach((card) => card.style.setProperty("--tp", "1"));
      return;
    }

    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const vh = window.innerHeight;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const stagger = Number(card.dataset.revealDelay || "0");
        const start = vh * 0.96 + stagger * 40;
        const end = vh * 0.62 + stagger * 40;
        const progress = clamp((start - rect.top) / Math.max(1, start - end), 0, 1);
        card.style.setProperty("--tp", progress.toFixed(3));
      });
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [containerRef, selector]);
}
