// app/components/careers/GurugramCareersPage.tsx
"use client";

import Hero from "./ui/Hero";
import About from "../about-us/ui/About";
import HiringProcess from "./ui/HiringProcess";
import Perks from "./ui/Perks";
import WhyJoin from "./ui/WhyJoin";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import { withCareerDefaults, type CareersPageContent } from "./types";

export default function GurugramCareersPage({
  content,
}: {
  content?: CareersPageContent | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        content={withCareerDefaults({
          eyebrow: "Careers at Urban Cruise Gurugram",
          title: "Join our team and",
          titleHighlight: "drive your career forward",
          description:
            "At Urban Cruise Gurugram, we value our employees and offer opportunities for growth, learning, and making a difference in the travel industry.",
          backgroundImageAlt: "Careers at Urban Cruise Gurugram",
        }, content?.hero)}
      />
      <About
        content={withCareerDefaults({
          eyebrow: "Who we are",
          title: "Driven by comfort,",
          titleHighlight: "trusted by Gurugram",
          ctaText: "Explore Openings",
          ctaHref: "/gurugram/careers-at-urban-cruise",
        }, content?.about)}
      />
      <WhyJoin
        content={withCareerDefaults({
          eyebrow: "Why Join Us",
          title: "Be a part of",
          titleHighlight: "Urban Cruise Gurugram",
        }, content?.whyJoin)}
      />
      <Perks
        location="gurugram"
        content={withCareerDefaults({
          eyebrow: "Perks & Benefits",
          title: "What we offer",
          titleHighlight: "to our team members",
        }, content?.perks)}
      />
      <HiringProcess
        content={withCareerDefaults({
          eyebrow: "Hiring Process",
          title: "How to",
          titleHighlight: "join our team",
        }, content?.hiringProcess)}
      />
      <OurTrustedPartner
        content={withCareerDefaults({
          eyebrow: "Our trusted partner",
          title: "Partnering with",
          titleHighlight: "the best in the industry",
        }, content?.partners)}
      />
      <DelhiVehicleRentalServiceInIndia
        content={withCareerDefaults({
          eyebrow: "Our Network",
          title: "INDIA",
          titleHighlight: "",
          subtitle: "",
          description:
            "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.",
        }, content?.network)}
      />
    </div>
  );
}
