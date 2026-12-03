// app/components/contact/GurugramContactPage.tsx
"use client";

import Hero from "./ui/Hero";
import ContactForm from "./ui/ContactForm";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import {
  mergeContactFormSection,
  type ContactPageProps,
} from "./types";

export default function GurugramContactPage({ content }: ContactPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        content={mergeContactFormSection({
          eyebrow: "Contact Us",
          title: "Get in touch with",
          titleHighlight: "Urban Cruise Gurugram",
          description:
            "Have questions or feedback? We'd love to hear from you!",
          backgroundImageAlt: "Contact Us at Urban Cruise Gurugram",
        }, content?.hero)}
      />
      <ContactForm
        content={mergeContactFormSection({
          eyebrow: "Contact Form",
          title: "Reach out to",
          titleHighlight: "Urban Cruise Gurugram",
        }, content?.contactForm)}
      />
      <OurTrustedPartner
        content={mergeContactFormSection({
          eyebrow: "Our trusted partner",
          title: "Partnering with",
          titleHighlight: "the best in the industry",
        }, content?.partners)}
      />
      <DelhiVehicleRentalServiceInIndia
        content={mergeContactFormSection({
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
