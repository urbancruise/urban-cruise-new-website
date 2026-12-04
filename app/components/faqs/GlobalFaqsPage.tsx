import FaqsPageLayout, {
  type FaqsPageContent,
} from "./ui/FaqsPageLayout";
import { getFaqsPageContent } from "./ui/getFaqsPageContent";

const pageContent: FaqsPageContent = {
  locationName: "India",
  description:
    "Find answers to common questions about Urban Cruise vehicle rentals and travel services across India.",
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
      id: "global-booking",
      question: "How do I book a vehicle with Urban Cruise?",
      answer:
        "Choose a vehicle and enter your trip details on our website, or contact our team for help with availability and booking.",
      category: "booking",
    },
    {
      id: "global-cities",
      question: "Which cities and routes do you serve?",
      answer:
        "Service availability depends on your pickup city, destination, and vehicle. Share your trip details with our team to confirm the available options.",
      category: "services",
    },
    {
      id: "global-vehicles",
      question: "What types of vehicles can I book?",
      answer:
        "Vehicle options include cars, SUVs, tempo travellers, and buses. Availability varies by city and travel requirements.",
      category: "vehicles",
    },
    {
      id: "global-outstation",
      question: "Can I book a vehicle for an outstation trip?",
      answer:
        "Outstation bookings may be available depending on the vehicle, route, and booking terms. Contact our team to confirm your itinerary.",
      category: "services",
    },
    {
      id: "global-driver",
      question: "Can I book a vehicle with a professional driver?",
      answer:
        "Driver availability depends on the selected vehicle and package. Confirm the details with our team when making your booking.",
      category: "vehicles",
    },
    {
      id: "global-payment",
      question: "What payment methods do you accept?",
      answer:
        "Payment options can vary by booking. Our team will confirm the available payment methods and terms before your booking is finalized.",
      category: "payment",
    },
    {
      id: "global-cancellation",
      question: "What is the cancellation or modification policy?",
      answer:
        "Cancellation and modification terms depend on your booking. Please check the terms shared with your booking or contact our team for assistance.",
      category: "booking",
    },
    {
      id: "global-safety",
      question: "How do you maintain passenger safety?",
      answer:
        "Urban Cruise focuses on vehicle maintenance and verified professional drivers. Contact our team if you have specific accessibility or safety requirements.",
      category: "safety",
    },
  ],
};

export default async function GlobalFaqsPage() {
  const content = await getFaqsPageContent("global", pageContent);
  return <FaqsPageLayout {...content} />;
}
