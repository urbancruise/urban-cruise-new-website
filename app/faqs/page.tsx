import GlobalFaqsPage from "@/app/components/faqs/GlobalFaqsPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";

const description =
  "Find answers to common questions about Urban Cruise vehicle rentals and travel services across India.";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/faqs")) ?? {
      title: "Frequently Asked Questions | Urban Cruise",
      description,
    }
  );
}

export default function FaqsPage() {
  return (
    <>
      <PageJsonLd
        name="Frequently Asked Questions"
        description={description}
        path="/faqs"
      />
      <GlobalFaqsPage />
    </>
  );
}
