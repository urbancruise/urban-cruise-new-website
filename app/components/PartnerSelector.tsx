// app/components/PartnerSelector.tsx
"use client";

import React from "react";
import { useLocation } from "@/app/context/LocationContext";
import dynamic from "next/dynamic";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";
import type { PartnerPageContent, PartnerPageProps } from "./partner/types";

// Lazy load partner components for better performance
const DelhiPartnerPage = dynamic(() => import("./partner/DelhiPartnerPage"), { loading: SectionSkeleton });
const GurugramPartnerPage = dynamic(() => import("./partner/GurugramPartnerPage"), { loading: SectionSkeleton });
const MumbaiPartnerPage = dynamic(() => import("./partner/MumbaiPartnerPage"), { loading: SectionSkeleton });
const PunePartnerPage = dynamic(() => import("./partner/PunePartnerPage"), { loading: SectionSkeleton });

// Fallback component for missing partner pages
const PartnerComingSoon: React.ComponentType<PartnerPageProps> = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Partner page coming soon for this location.</p>
    </div>
  );
};

export default function PartnerSelector({
  content,
}: {
  content?: PartnerPageContent;
}) {
  const { location } = useLocation();

  // Map locations to their respective partner components
  const partnerMap: Record<string, React.ComponentType<PartnerPageProps>> = {
    delhi: DelhiPartnerPage,
    gurugram: GurugramPartnerPage,
    mumbai: MumbaiPartnerPage,
    pune: PunePartnerPage,
  };

  // Get the appropriate partner component
  const PartnerComponent = partnerMap[location] || PartnerComingSoon;

  return <PartnerComponent content={content} />;
}

