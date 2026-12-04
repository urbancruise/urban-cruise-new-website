import FaqsPageLayout, {
  type FaqsPageContent,
} from "./ui/FaqsPageLayout";
import { getFaqsPageContent } from "./ui/getFaqsPageContent";

const pageContent: FaqsPageContent = {
  locationName: "Mumbai",
  description:
    "Find answers to the most common questions about our services in Mumbai.",
  categories: [
    { id: "all", label: "All questions" },
    { id: "booking", label: "Booking" },
    { id: "vehicles", label: "Vehicles" },
    { id: "services", label: "Services" },
    { id: "payment", label: "Payment" },
    { id: "safety", label: "Safety" },
  ],
  faqs: [
    {
      id: "mumbai-booking",
      question: "How do I book a vehicle in Mumbai?",
      answer:
        "You can book through our website, mobile app, or by calling our customer service. We offer 24/7 booking support for Mumbai clients.",
      category: "booking",
    },
    {
      id: "mumbai-cancellation",
      question: "What is the cancellation policy?",
      answer:
        "Cancellations made 24 hours before the scheduled pickup time are eligible for a full refund. Cancellations within 24 hours may be subject to a fee.",
      category: "booking",
    },
    {
      id: "mumbai-vehicles",
      question: "What types of vehicles are available in Mumbai?",
      answer:
        "We offer luxury sedans, SUVs, tempo travellers, mini buses, and luxury buses. Our fleet includes Mercedes, BMW, Volvo buses, and premium SUVs.",
      category: "vehicles",
    },
    {
      id: "film-shoot",
      question: "Can I get a vehicle for a film shoot in Mumbai?",
      answer:
        "Yes! We specialize in providing vehicles for film shoots, celebrity transport, and production needs in Mumbai. We offer both standard and premium vehicles.",
      category: "services",
    },
    {
      id: "mumbai-airport",
      question: "Do you offer airport transfers in Mumbai?",
      answer:
        "Yes, we provide reliable airport transfer services to and from Chhatrapati Shivaji Maharaj International Airport. Our drivers track flight schedules for timely pickup.",
      category: "services",
    },
    {
      id: "mumbai-groups",
      question: "Can you handle large group transportation in Mumbai?",
      answer:
        "Absolutely! We offer tempo travellers, mini buses, and luxury buses for group transportation. Perfect for corporate events, weddings, and group tours.",
      category: "services",
    },
    {
      id: "mumbai-payment",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit/debit cards, UPI, net banking, and cash. For corporate clients, we offer flexible billing options.",
      category: "payment",
    },
    {
      id: "mumbai-safety",
      question: "What safety measures do you follow?",
      answer:
        "We follow strict safety protocols including regular vehicle sanitization, mandatory seat belts, driver background verification, and GPS tracking.",
      category: "safety",
    },
  ],
};

export default async function MumbaiFaqsPage() {
  const content = await getFaqsPageContent("mumbai", pageContent);
  return <FaqsPageLayout {...content} />;
}
