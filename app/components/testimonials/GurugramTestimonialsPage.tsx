"use client";

import Hero from "./ui/Hero";
import TestimonialsSection from "./ui/TestimonialsSection";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import type { TestimonialsPageProps } from "./types";

export default function GurugramTestimonialsPage({ content }: TestimonialsPageProps) {
  return (
    <main className="min-h-screen bg-white">
      <Hero
        content={content?.hero || {
          eyebrow: "Customer Experiences",
          title: "Real Stories.",
          titleHighlight: "Real Journeys.",
          description:
            "Discover why customers across Gurugram trust Urban Cruise for comfortable, reliable and memorable journeys.",
          backgroundImageAlt: "Customer testimonials at Urban Cruise Gurugram",
        }}
      />
      <TestimonialsSection
        content={content?.testimonials || {
          eyebrow: "Customer Testimonials",
          title: "Experiences That",
          titleHighlight: "Matter",
        }}
      />
      <OurTrustedPartner
        content={content?.partners || {
          eyebrow: "Our trusted partner",
          title: "Partnering with",
          titleHighlight: "the best in the industry",
        }}
      />
      <DelhiVehicleRentalServiceInIndia
        content={content?.network || {
          eyebrow: "Our Network",
          title: "INDIA",
          titleHighlight: "",
          subtitle: "",
          description:
            "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.",
        }}
      />
    </main>
  );
}
