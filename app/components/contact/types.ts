import type { VehicleRentalServiceContent } from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import type { ContactDetails } from "./ui/ContactForm";
import type { HeroProps } from "./ui/Hero";

export interface ContactFormSectionContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  officeHeading?: string;
  phones?: ContactDetails["phones"];
  emails?: ContactDetails["emails"];
  offices?: ContactDetails["offices"];
}

export interface ContactPageContent {
  hero?: NonNullable<HeroProps["content"]>;
  contactForm?: ContactFormSectionContent;
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

export interface ContactPageProps {
  content?: ContactPageContent;
}

export function mergeContactFormSection<T extends object>(
  fallback: T,
  content?: Partial<T>
): T {
  const merged = { ...fallback, ...content };

  for (const key of Object.keys(fallback) as Array<keyof T>) {
    const value = content?.[key];
    if (
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0)
    ) {
      Object.assign(merged, { [key]: fallback[key] });
    }
  }

  return merged;
}
