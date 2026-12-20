"use client";

import React, { useEffect, useState } from "react";
import RosetteMark from "./RosetteMark";

export default function IntroPreloader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const immediateTimer = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(immediateTimer);
    }

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 420);
    const doneTimer = window.setTimeout(() => setPhase("done"), 920);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#101010] transition-opacity duration-500 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <RosetteMark size={40} className="animate-rosette-spin" />
      </div>
    </div>
  );
}
