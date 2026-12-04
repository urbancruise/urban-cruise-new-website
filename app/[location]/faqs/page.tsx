// app/[location]/faqs/page.tsx
import { notFound, redirect } from "next/navigation";
import type { ComponentType } from "react";
import { isValidLocationAsync } from "@/app/lib/location";
import DelhiFaqsPage from "@/app/components/faqs/DelhiFaqsPage";
import GurugramFaqsPage from "@/app/components/faqs/GurugramFaqsPage";
import MumbaiFaqsPage from "@/app/components/faqs/MumbaiFaqsPage";
import PuneFaqsPage from "@/app/components/faqs/PuneFaqsPage";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import PageJsonLd from "@/app/components/seo/PageJsonLd";

const FAQ_PAGES: Record<string, ComponentType> = {
  delhi: DelhiFaqsPage,
  gurugram: GurugramFaqsPage,
  mumbai: MumbaiFaqsPage,
  pune: PuneFaqsPage,
};

interface FaqsPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: FaqsPageProps) {
  const { location } = await params;
  const path = `/${location}/faqs`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "faqs", path)
  );
}

export default async function FaqsPage({ params }: FaqsPageProps) {
  const { location } = await params;

  if (location === "global") redirect("/faqs");

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();

  const CityFaqsPage = FAQ_PAGES[location];
  if (!CityFaqsPage) notFound();

  return (
    <>
      <PageJsonLd
        name={`Vehicle Rental FAQs in ${location}`}
        description={`Answers about vehicle rentals, bookings and travel services in ${location}.`}
        path={`/${location}/faqs`}
      />
      <CityFaqsPage />
    </>
  );
}
