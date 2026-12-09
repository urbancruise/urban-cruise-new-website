import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import Hero from "./ui/Hero";
import About from "../about-us/ui/About";
import HiringProcess from "./ui/HiringProcess";
import Perks from "./ui/Perks";
import WhyJoin from "./ui/WhyJoin";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import { withCareerDefaults, type CareersPageContent } from "./types";

export default function GlobalCareersPage({
  content,
}: {
  content?: CareersPageContent | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        content={withCareerDefaults({
          eyebrow: "Careers at Urban Cruise",
          title: "Build your career",
          titleHighlight: "with Urban Cruise",
          description:
            "Join a team helping people travel more comfortably. Explore opportunities across operations, sales, technology, customer support, and more.",
          backgroundImageAlt: "Careers at Urban Cruise",
        }, content?.hero)}
      />
      <About
        content={withCareerDefaults({
          eyebrow: "Who we are",
          title: "Driven by comfort,",
          titleHighlight: "trusted across India",
          ctaText: "Explore Opportunities",
          ctaHref: "/careers-at-urban-cruise",
        }, content?.about)}
      />
      <WhyJoin
        content={withCareerDefaults(
          {
            eyebrow: "Careers at Urban Cruise",
            title: "Why work",
            titleHighlight: "with us",
            description:
              "Urban Cruise started with a simple idea: travel should be safe, clean and on time. Our drivers, coordinators and support staff make that happen every day, and we treat them like the backbone of the company.",
          },
          content?.whyJoin
        )}
      />
      <Perks
        location="delhi"
        content={withCareerDefaults(
          {
            eyebrow: "Our Departments",
            title: "Find your",
            titleHighlight: "team",
            description:
              "Whether you love driving, selling, planning or building technology, there is a team at Urban Cruise where your skills can take us, and your career, further.",
          },
          content?.perks
        )}
      />
      <HiringProcess
        content={withCareerDefaults(
          {
            eyebrow: "Hiring Process",
            title: "How hiring",
            titleHighlight: "works",
            description: "Most people hear back within 3 working days.",
          },
          content?.hiringProcess
        )}
      />
      <OurTrustedPartner
        content={withCareerDefaults({
          eyebrow: "Our trusted partners",
          title: "Building better",
          titleHighlight: "travel experiences",
          subtitle: "Working together to serve our customers",
          description:
            "We value the organisations and partners who help us deliver dependable travel services to customers.",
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
