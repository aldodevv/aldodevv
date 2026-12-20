"use client";

import React from "react";
import IntroPreloader from "./components/IntroPreloader";
import PortfolioNavbar from "./components/PortfolioNavbar";
import HeroManifestoChapter from "./sections/HeroManifestoChapter";
import PhoneShowcaseChapter from "./sections/PhoneShowcaseChapter";
import EngineeringWorkspaceChapter from "./sections/EngineeringWorkspaceChapter";
import EcosystemOrbitChapter from "./sections/EcosystemOrbitChapter";
import ProjectsGridSection from "./sections/ProjectsGridSection";
import ProfileMarqueeSection from "./sections/ProfileMarqueeSection";
import ClosingCtaSection from "./sections/ClosingCtaSection";
import PortfolioFooter from "./components/PortfolioFooter";

export default function PortfolioView() {
  return (
    <>
      <IntroPreloader />
      <PortfolioNavbar />

      <main className="relative w-full bg-[#101010]">
        <HeroManifestoChapter />
        <PhoneShowcaseChapter />
        <EngineeringWorkspaceChapter />
        <EcosystemOrbitChapter />
        <ProjectsGridSection />
        <ProfileMarqueeSection />
        <ClosingCtaSection />
      </main>

      <PortfolioFooter />
    </>
  );
}
