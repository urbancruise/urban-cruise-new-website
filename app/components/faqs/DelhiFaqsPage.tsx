import FaqsPageLayout, {
  type FaqsPageContent,
} from "./ui/FaqsPageLayout";
import { getFaqsPageContent } from "./ui/getFaqsPageContent";

const pageContent: FaqsPageContent = {
  locationName: "Delhi",
  description:
    "Find answers to the most common questions about our vehicle rental and travel services in Delhi.",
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
      id: "book-vehicle",
      question: "How do I book a vehicle in India?",
      answer:
        "You can book a vehicle through our website, mobile app, or by calling our customer service. Simply select your preferred vehicle, choose your date and time, and complete the booking process.",
      category: "booking",
    },
    {
      id: "cancellation",
      question: "What is the cancellation policy?",
      answer:
        "Cancellations made 24 hours before the scheduled pickup time are eligible for a full refund. Cancellations within 24 hours may be subject to a cancellation fee.",
      category: "booking",
    },
    {
      id: "advance",
      question: "How far in advance should I book?",
      answer:
        "We recommend booking at least 24-48 hours in advance for the best availability, especially during peak seasons, festivals, and special events across India.",
      category: "booking",
    },
    {
      id: "vehicle-types",
      question: "What types of vehicles are available in India?",
      answer:
        "We offer a wide range of vehicles including SUVs, sedans, luxury cars, tempo travellers, mini buses, and luxury buses. Our fleet includes Toyota Innova, Ertiga, Mercedes Sprinter, Volvo buses, and more.",
      category: "vehicles",
    },
    {
      id: "maintenance",
      question: "Are the vehicles well-maintained?",
      answer:
        "Yes, all our vehicles undergo regular maintenance checks and are thoroughly cleaned and sanitized before every trip. We ensure the highest standards of quality and safety.",
      category: "vehicles",
    },
    {
      id: "airport",
      question: "Do you offer airport transfers across India?",
      answer:
        "Yes, we provide reliable airport transfer services in major Indian cities. Our drivers track flight schedules to ensure timely pickup.",
      category: "services",
    },
    {
      id: "heritage",
      question: "Can I book a vehicle for a heritage tour in India?",
      answer:
        "Absolutely! We support heritage tours across India, from Delhi's Red Fort and Qutub Minar to Mumbai's Gateway of India, Jaipur's forts, and more.",
      category: "services",
    },
    {
      id: "payment-methods",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit/debit cards, UPI, net banking, and cash. For corporate clients, we also offer flexible billing options.",
      category: "payment",
    },
    {
      id: "safety-measures",
      question: "What safety measures do you follow?",
      answer:
        "We follow strict safety protocols including regular vehicle sanitization, mandatory seat belts, driver background verification, and GPS tracking for all trips.",
      category: "safety",
    },
  ],
};

export default async function DelhiFaqsPage() {
  const content = await getFaqsPageContent("delhi", pageContent);
  return <FaqsPageLayout {...content} />;
}
