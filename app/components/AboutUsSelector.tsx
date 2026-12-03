// app/components/AboutUsSelector.tsx
"use client";

import React from "react";
import dynamic from "next/dynamic";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";
import type { AboutUsPageProps } from "./about-us/types";

// Lazy load about-us components for better performance
const DelhiAboutPage = dynamic<AboutUsPageProps>(() => import("./about-us/DelhiAboutPage"), { loading: SectionSkeleton });
const GurugramAboutPage = dynamic<AboutUsPageProps>(() => import("./about-us/GurugramAboutPage"), { loading: SectionSkeleton });
const MumbaiAboutPage = dynamic<AboutUsPageProps>(() => import("./about-us/MumbaiAboutPage"), { loading: SectionSkeleton });
const PuneAboutPage = dynamic<AboutUsPageProps>(() => import("./about-us/PuneAboutPage"), { loading: SectionSkeleton });

// Fallback component for missing about-us pages
function AboutComingSoon() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">About page coming soon for this location.</p>
    </div>
  );
}

export default function AboutUsSelector({
  location,
  content,
}: AboutUsPageProps & { location: string }) {
  // Map locations to their respective about-us components
  const aboutMap: Record<string, React.ComponentType<AboutUsPageProps>> = {
    delhi: DelhiAboutPage,
    gurugram: GurugramAboutPage,
    mumbai: MumbaiAboutPage,
    pune: PuneAboutPage,
  };

  // Get the appropriate about-us component or use a default
  const AboutComponent = aboutMap[location] || AboutComingSoon;

  return <AboutComponent content={content} />;
}

