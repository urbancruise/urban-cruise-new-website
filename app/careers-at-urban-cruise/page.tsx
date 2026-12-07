import GlobalCareersContent from "@/app/components/careers/GlobalCareersPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getCareersContent } from "@/lib/cms";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/careers-at-urban-cruise")) ?? {
      title: "Careers at Urban Cruise",
      description: "Explore careers and join the Urban Cruise travel team.",
    }
  );
}

export default async function GlobalCareersPage() {
  const careers = await getCareersContent("global");

  return (
    <>
      <PageJsonLd
        name="Careers at Urban Cruise"
        description="Explore careers and join the Urban Cruise travel team."
        path="/careers-at-urban-cruise"
      />
      <GlobalCareersContent content={careers?.content} />
    </>
  );
}
