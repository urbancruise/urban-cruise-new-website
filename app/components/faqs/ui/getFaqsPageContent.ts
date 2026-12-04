import { getFaqsContent } from "@/lib/cms";
import type { FaqsPageContent } from "./FaqsPageLayout";

export async function getFaqsPageContent(
  citySlug: string,
  fallback: FaqsPageContent
): Promise<FaqsPageContent> {
  const response = await getFaqsContent(citySlug);
  const content = response?.content;
  const faqItems = content?.faqs?.items;
  const faqCategories = content?.faqs?.categories;

  return {
    ...fallback,
    hero: content?.hero,
    partners: content?.partners,
    network: content?.network,
    faqs: faqItems?.length ? faqItems : fallback.faqs,
    categories: faqCategories?.length ? faqCategories : fallback.categories,
  };
}
