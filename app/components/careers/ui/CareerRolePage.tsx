import Link from "next/link";

import { formatLocationName } from "@/app/lib/location";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import type { CareerDepartment } from "./careerRoles";
import Hero from "./Hero";
import CareerOpenings from "./CareerOpenings";
import SalesCareerSections, {
  SalesCareerBenefits,
} from "./SalesCareerSections";
import ItCareerSections, { ItCareerBenefits } from "./ItCareerSections";
import HrCareerSections, { HrCareerBenefits } from "./HrCareerSections";
import DigitalMarketingCareerSections from "./DigitalMarketingCareerSections";
import OperationsCareerSections from "./OperationsCareerSections";
import FinanceCareerSections, {
  FinanceCareerBenefits,
} from "./FinanceCareerSections";

interface CareerRolePageProps {
  department: CareerDepartment;
  location: string;
}

export default function CareerRolePage({
  department,
  location,
}: CareerRolePageProps) {
  const cityName = formatLocationName(location);
  const path = `/${location}/${department.slug}`;
  const description = `${department.description} Explore ${department.pageTitle} career opportunities at Urban Cruise in ${cityName}.`;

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
            eyebrow: `${department.pageTitle} Careers in ${cityName}`,
            title: "Build your career in",
            titleHighlight: department.pageTitle,
            description,
            backgroundImageAlt: `${department.pageTitle} careers at Urban Cruise in ${cityName}`,
          }}
        />
        {department.id === "sales" && <SalesCareerBenefits />}
        {department.id === "it" && <ItCareerBenefits />}
        {department.id === "human-resources" && <HrCareerBenefits />}
        {department.id === "accounts-finance" && <FinanceCareerBenefits />}
        {"openings" in department && (
          <CareerOpenings
            openings={department.openings}
            location={location}
            showLocation={
              department.id === "digital-marketing" ||
              department.id === "accounts-finance"
            }
          />
        )}
        {department.id === "sales" && <SalesCareerSections />}
        {department.id === "it" && <ItCareerSections />}
        {department.id === "human-resources" && <HrCareerSections />}
        {department.id === "digital-marketing" && (
          <DigitalMarketingCareerSections />
        )}
        {department.id === "operations" && <OperationsCareerSections />}
        {department.id === "accounts-finance" && <FinanceCareerSections />}
        <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#03C35E]">
                Career opportunities
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#142236] sm:text-4xl">
                {department.title} at Urban Cruise {cityName}
              </h2>
              <p className="mt-5 text-base leading-7 text-gray-600">
                {department.description}
              </p>

              <div className="mt-8 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {department.title}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {cityName}
                  </p>
                </div>
              </div>

              <Link
                href={`/${location}/careers-at-urban-cruise#departments`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#03C35E] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#029a4a]"
              >
                Explore all departments <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
