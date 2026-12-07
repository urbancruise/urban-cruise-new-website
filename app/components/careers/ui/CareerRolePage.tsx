import Link from "next/link";

import { formatLocationName } from "@/app/lib/location";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCareersContent } from "@/lib/cms";
import type { CareerDepartment, CareerOpening } from "./careerRoles";
import Hero from "./Hero";
import CareerOpenings from "./CareerOpenings";
import SalesCareerSections from "./SalesCareerSections";
import ItCareerSections from "./ItCareerSections";
import HrCareerSections from "./HrCareerSections";
import DigitalMarketingCareerSections from "./DigitalMarketingCareerSections";
import OperationsCareerSections from "./OperationsCareerSections";
import FinanceCareerSections from "./FinanceCareerSections";
import CareerRoleBenefits from "./CareerRoleBenefits";
import OurTrustedPartner from "../../ourtrustedpartner/OurTrustedPartner";
import DelhiVehicleRentalServiceInIndia from "../../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";

interface CareerRolePageProps {
  department: CareerDepartment;
  location: string;
}

export default async function CareerRolePage({
  department,
  location,
}: CareerRolePageProps) {
  const cityName = formatLocationName(location);
  const path = `/${location}/${department.slug}`;
  const description = `${department.description} Explore ${department.pageTitle} career opportunities at Urban Cruise in ${cityName}.`;
  const careersResponse =
    department.id === "sales" ||
    department.id === "it" ||
    department.id === "human-resources" ||
    department.id === "digital-marketing" ||
    department.id === "operations" ||
    department.id === "accounts-finance"
      ? await getCareersContent(location)
      : null;
  const careersContent = careersResponse?.content;
  const rolePage =
    department.id === "sales"
      ? careersContent?.salesPage
      : department.id === "it"
        ? careersContent?.itPage
        : department.id === "human-resources"
          ? careersContent?.humanResourcesPage
          : department.id === "digital-marketing"
            ? careersContent?.digitalMarketingPage
            : department.id === "operations"
              ? careersContent?.operationsPage
              : department.id === "accounts-finance"
                ? careersContent?.accountsFinancePage
                : undefined;
  const departmentOpenings: readonly CareerOpening[] = department.openings;
  const interpolateCity = (value: string | undefined, fallback: string) =>
    (value?.trim() || fallback).replace(/\{city\}/g, cityName);
  const roleOpenings =
    rolePage?.openings?.length
      ? rolePage.openings.map((opening, index) => {
          const fallback =
            departmentOpenings[index % departmentOpenings.length];
          const rawSkills: unknown = opening.skills;
          const skills = Array.isArray(rawSkills)
            ? rawSkills.filter(
                (skill): skill is string =>
                  typeof skill === "string" && Boolean(skill.trim())
              )
            : typeof rawSkills === "string"
              ? rawSkills.split(",").map((skill) => skill.trim()).filter(Boolean)
              : [];
          const positions = Number(opening.positions);
          return {
            ...fallback,
            ...opening,
            title: opening.title?.trim() || fallback.title,
            positions: Number.isFinite(positions) && positions > 0
              ? positions
              : fallback.positions,
            skills: skills.length ? skills : fallback.skills,
            description: opening.description?.trim() || fallback.description,
            applicationTitle:
              opening.applicationTitle?.trim() || fallback.applicationTitle,
            applicationDescription:
              opening.applicationDescription?.trim() ||
              fallback.applicationDescription,
            applicationMessagePlaceholder:
              opening.applicationMessagePlaceholder?.trim() ||
              fallback.applicationMessagePlaceholder,
            applicationIcon:
              opening.applicationIcon || fallback.applicationIcon,
          };
        })
      : departmentOpenings;
  const heroContent = rolePage?.hero;
  const opportunity = rolePage?.opportunity;

  return (
    <>
      <PageJsonLd
        name={`${department.pageTitle} Careers in ${cityName}`}
        description={description}
        path={path}
      />
      <main className="min-h-screen bg-white">
        <Hero
          content={{
            eyebrow: interpolateCity(
              heroContent?.eyebrow,
              `${department.pageTitle} Careers in ${cityName}`
            ),
            title: heroContent?.title?.trim() || "Build your career in",
            titleHighlight:
              heroContent?.titleHighlight?.trim() || department.pageTitle,
            description: interpolateCity(
              heroContent?.description,
              description
            ),
            backgroundImage: heroContent?.backgroundImage,
            backgroundImageAlt:
              heroContent?.backgroundImageAlt?.trim() ||
              `${department.pageTitle} careers at Urban Cruise in ${cityName}`,
            vehiclesImage: heroContent?.vehiclesImage,
            vehiclesImageAlt: heroContent?.vehiclesImageAlt,
          }}
        />
        <CareerRoleBenefits
          departmentId={department.id}
          roleBenefits={rolePage?.benefits}
        />
        {"openings" in department && (
          <CareerOpenings
            openings={rolePage ? roleOpenings : departmentOpenings}
            location={location}
            showLocation={
              department.id === "digital-marketing" ||
              department.id === "accounts-finance"
            }
            sectionContent={rolePage?.openingsSection}
          />
        )}
        {department.id === "sales" && (
          <SalesCareerSections content={rolePage} />
        )}
        {department.id === "it" && <ItCareerSections content={rolePage} />}
        {department.id === "human-resources" && (
          <HrCareerSections content={rolePage} />
        )}
        {department.id === "digital-marketing" && (
          <DigitalMarketingCareerSections content={rolePage} />
        )}
        {department.id === "operations" && (
          <OperationsCareerSections content={rolePage} />
        )}
        {department.id === "accounts-finance" && (
          <FinanceCareerSections content={rolePage} />
        )}
        <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#03C35E]">
                {opportunity?.eyebrow?.trim() || "Career opportunities"}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#142236] sm:text-4xl">
                {interpolateCity(
                  opportunity?.title,
                  `${department.title} at Urban Cruise ${cityName}`
                )}
              </h2>
              <p className="mt-5 text-base leading-7 text-gray-600">
                {interpolateCity(
                  opportunity?.description,
                  department.description
                )}
              </p>

              <div className="mt-8 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">
                    {opportunity?.departmentLabel?.trim() || "Department"}
                  </p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {department.title}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">
                    {opportunity?.locationLabel?.trim() || "Location"}
                  </p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {cityName}
                  </p>
                </div>
              </div>

              <Link
                href={`/${location}/careers-at-urban-cruise#departments`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#03C35E] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#029a4a]"
              >
                {opportunity?.buttonLabel?.trim() ||
                  "Explore all departments"}{" "}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>
        <OurTrustedPartner
          content={careersContent?.partners ?? {
            eyebrow: "Our trusted partner",
            title: "Partnering with",
            titleHighlight: "the best in the industry",
          }}
        />
        <DelhiVehicleRentalServiceInIndia
          content={careersContent?.network ?? {
            eyebrow: "Our Network",
            title: "INDIA",
            titleHighlight: "",
            subtitle: "",
            description:
              "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.",
          }}
        />
      </main>
    </>
  );
}
