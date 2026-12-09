import GlobalBlogContent from "@/app/components/blog/GlobalBlogPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/blog")) ?? {
      title: "Urban Cruise Blog | Travel and Vehicle Rental Guides",
      description:
        "Travel inspiration, rental advice, and destination guides from Urban Cruise.",
    }
  );
}

export default function GlobalBlogPage() {
  return (
    <>
      <PageJsonLd
        name="Urban Cruise Blog"
        description="Travel inspiration, rental advice, and destination guides from Urban Cruise."
        path="/blog"
      />
      <GlobalBlogContent />
    </>
  );
}

