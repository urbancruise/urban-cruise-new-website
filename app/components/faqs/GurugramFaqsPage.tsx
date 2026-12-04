import FaqsPageLayout, {
  type FaqsPageContent,
} from "./ui/FaqsPageLayout";
import { getFaqsPageContent } from "./ui/getFaqsPageContent";

const pageContent: FaqsPageContent = {
  locationName: "Gurugram",
  description:
    "Find answers to the most common questions about our corporate services in Gurugram.",
  categories: [
    { id: "all", label: "All questions" },
    { id: "booking", label: "Booking" },
    { id: "corporate", label: "Corporate" },
    { id: "vehicles", label: "Vehicles" },
    { id: "payment", label: "Payment" },
    { id: "safety", label: "Safety" },
  ],
  faqs: [
    {
      id: "corporate-booking",
      question: "How do I book a corporate vehicle in Gurugram?",
      answer:
        "You can book through our website, mobile app, or by contacting our corporate sales team. We offer dedicated account managers for corporate clients in Gurugram.",
      category: "booking",
    },
    {
      id: "corporate-cancellation",
      question: "What is the cancellation policy for corporate bookings?",
      answer:
        "Corporate bookings have flexible cancellation policies. Please refer to your corporate agreement or contact your account manager for specific terms.",
      category: "booking",
    },
    {
      id: "dedicated-vehicles",
      question: "Do you offer dedicated vehicles for corporate clients?",
      answer:
        "Yes, we provide dedicated vehicles and drivers for corporate clients in Gurugram. We also offer fleet management solutions for businesses.",
      category: "corporate",
    },
    {
      id: "corporate-events",
      question: "Can you handle large corporate events?",
      answer:
        "Absolutely! We specialize in corporate events, conferences, and team outings. Our fleet includes tempo travellers, mini buses, and luxury buses for groups of all sizes.",
      category: "corporate",
    },
    {
      id: "corporate-vehicle-options",
      question: "What vehicles are available for corporate travel in Gurugram?",
      answer:
        "We offer luxury sedans, SUVs, tempo travellers, mini buses, and luxury buses. Our fleet includes Mercedes Sprinter, Volvo buses, and premium SUVs.",
      category: "vehicles",
    },
    {
      id: "corporate-payment",
      question: "What payment options are available for corporate clients?",
      answer:
        "Corporate clients can choose from monthly billing, prepaid accounts, or per-trip payments. We also offer customized payment solutions for long-term partnerships.",
      category: "payment",
    },
    {
      id: "corporate-safety",
      question: "What safety measures are followed for corporate travel?",
      answer:
        "We maintain the highest safety standards including regular vehicle maintenance, driver background verification, GPS tracking, and real-time trip monitoring.",
      category: "safety",
    },
  ],
};

export default async function GurugramFaqsPage() {
  const content = await getFaqsPageContent("gurugram", pageContent);
  return <FaqsPageLayout {...content} />;
}
