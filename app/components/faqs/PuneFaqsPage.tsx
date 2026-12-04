import FaqsPageLayout, {
  type FaqsPageContent,
} from "./ui/FaqsPageLayout";
import { getFaqsPageContent } from "./ui/getFaqsPageContent";

const pageContent: FaqsPageContent = {
  locationName: "Pune",
  description:
    "Find answers to the most common questions about our heritage tours and services in Pune.",
  categories: [
    { id: "all", label: "All questions" },
    { id: "booking", label: "Booking" },
    { id: "heritage", label: "Heritage Tours" },
    { id: "vehicles", label: "Vehicles" },
    { id: "payment", label: "Payment" },
    { id: "safety", label: "Safety" },
  ],
  faqs: [
    {
      id: "pune-booking",
      question: "How do I book a vehicle in Pune?",
      answer:
        "You can book through our website, mobile app, or by calling our customer service. We offer flexible booking options for heritage tours and local travel.",
      category: "booking",
    },
    {
      id: "heritage-tours",
      question: "Do you offer heritage tours in Pune?",
      answer:
        "Yes! We specialize in heritage tours covering Pune's iconic landmarks including Shaniwar Wada, Aga Khan Palace, Sinhagad Fort, and more. Our knowledgeable drivers double as tour guides.",
      category: "heritage",
    },
    {
      id: "custom-heritage-tour",
      question: "Can I customize my heritage tour itinerary?",
      answer:
        "Absolutely! We offer customizable heritage tours based on your interests. Whether you're interested in history, architecture, or culture, we can create a personalized itinerary for you.",
      category: "heritage",
    },
    {
      id: "heritage-vehicles",
      question: "What vehicles are available for heritage tours?",
      answer:
        "We offer SUVs, tempo travellers, and premium vehicles perfect for heritage tours. Our fleet includes comfortable vehicles suitable for exploring Pune's historical sites.",
      category: "vehicles",
    },
    {
      id: "heritage-groups",
      question: "Are the vehicles suitable for group tours?",
      answer:
        "Yes, we offer tempo travellers and mini buses for group heritage tours. Perfect for educational groups, family tours, and cultural excursions.",
      category: "vehicles",
    },
    {
      id: "pune-payment",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit/debit cards, UPI, net banking, and cash. Special packages available for group bookings and educational tours.",
      category: "payment",
    },
    {
      id: "pune-safety",
      question: "What safety measures do you follow for heritage tours?",
      answer:
        "We ensure vehicle safety with regular maintenance, sanitization, and professional drivers who are familiar with Pune's heritage sites and routes.",
      category: "safety",
    },
  ],
};

export default async function PuneFaqsPage() {
  const content = await getFaqsPageContent("pune", pageContent);
  return <FaqsPageLayout {...content} />;
}
