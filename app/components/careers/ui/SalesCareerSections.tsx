import {
  FaBullseye,
  FaChartLine,
  FaCheck,
  FaComments,
  FaFileAlt,
  FaHandshake,
  FaHeadset,
  FaHeart,
  FaMapMarkerAlt,
  FaPhone,
  FaRedoAlt,
  FaSearch,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

const salesHighlights = [
  {
    icon: FaComments,
    title: "Communication",
    description: "Talk. Listen. Understand.",
  },
  {
    icon: FaBullseye,
    title: "Targets",
    description: "Own your performance.",
  },
  {
    icon: FaHeart,
    title: "Relationships",
    description: "Build customer trust.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    description: "Grow with the company.",
  },
];

const salesResponsibilities = [
  {
    icon: FaPhone,
    title: "Connect With Customers",
    description:
      "Speak with customers through calls, messages and other channels to understand their travel plans.",
  },
  {
    icon: FaSearch,
    title: "Understand Requirements",
    description:
      "Ask the right questions and identify the vehicle, route and service that best matches the customer.",
  },
  {
    icon: FaFileAlt,
    title: "Create Quotations",
    description:
      "Prepare suitable quotations and communicate pricing and service details clearly.",
  },
  {
    icon: FaRedoAlt,
    title: "Follow Up",
    description:
      "Maintain consistent follow-ups and keep every opportunity moving towards conversion.",
  },
  {
    icon: FaTrophy,
    title: "Achieve Targets",
    description:
      "Take ownership of sales goals and continuously improve your performance.",
  },
  {
    icon: FaHandshake,
    title: "Build Relationships",
    description:
      "Create long-term customer relationships through trust, responsiveness and great service.",
  },
];

const salesQualities = [
  {
    title: "Strong Communication",
    description: "Express yourself clearly and confidently.",
  },
  {
    title: "Customer Understanding",
    description: "Listen carefully and identify real needs.",
  },
  {
    title: "Positive Attitude",
    description: "Stay energetic even when things get challenging.",
  },
  {
    title: "Ownership",
    description: "Take responsibility for your customers and targets.",
  },
  {
    title: "Negotiation Skills",
    description: "Find solutions that create value for customers.",
  },
  {
    title: "Learning Mindset",
    description: "Keep learning and improving every day.",
  },
];

const salesGrowthSteps = [
  {
    title: "Sales Executive",
    description: "Learn the business, customers and sales process.",
  },
  {
    title: "Senior Executive",
    description: "Own larger opportunities and improve conversions.",
  },
  {
    title: "Team Leader",
    description: "Guide a team and take ownership of performance.",
  },
  {
    title: "Sales Leadership",
    description: "Lead teams, strategy and business growth.",
  },
];

const salesBenefits = [
  {
    icon: FaMapMarkerAlt,
    title: "Pan India",
    subtitle: "Travel Network",
  },
  {
    icon: FaHeadset,
    title: "Customer First",
    subtitle: "Sales Approach",
  },
  {
    icon: FaChartLine,
    title: "High Growth",
    subtitle: "Career Environment",
  },
  {
    icon: FaUsers,
    title: "Team Driven",
    subtitle: "Work Culture",
  },
];

export function SalesCareerBenefits() {
  return (
    <section
      aria-label="Sales team benefits"
      className="border-t-4 border-lime-500 bg-gradient-to-b from-lime-100 to-white px-4 pb-10 pt-5 font-serif sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(20,34,54,0.1)] sm:grid-cols-2 lg:grid-cols-4">
        {salesBenefits.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-col items-center border-b border-slate-200 px-5 py-6 text-center last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
            >
              <Icon size={20} aria-hidden className="text-amber-500" />
              <h3 className="mt-4 font-serif text-lg text-[#142236]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{item.subtitle}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function SalesCareerSections() {
  return (
    <>
      <section
        aria-labelledby="sales-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              The Sales Role
            </p>
            <h2
              id="sales-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              Be the person who makes{" "}
              <span className="text-amber-500">travel happen.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Sales at Urban Cruise is more than simply closing deals. You will
              speak with customers, understand their travel plans and recommend
              solutions that fit their requirements.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              From family vacations and weddings to corporate travel and
              pilgrimage journeys, every conversation gives you an opportunity
              to create value.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Understand customer travel requirements",
                "Recommend suitable vehicles and packages",
                "Build strong customer relationships",
                "Follow up with customers and convert opportunities",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-[#142236]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <FaCheck size={11} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_20px_60px_rgba(20,34,54,0.12)] sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl text-amber-500">
                <FaChartLine aria-hidden />
              </span>
              <h3 className="font-serif text-xl font-bold text-[#142236]">
                What makes Sales exciting?
              </h3>
            </div>
            <p className="mt-6 leading-7 text-[#142236]">
              Every customer is different. Every trip has a different story.
              Your job is to understand that story and turn it into the right
              travel solution.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {salesHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <Icon
                      size={18}
                      aria-hidden
                      className="text-amber-500"
                    />
                    <h4 className="mt-3 font-serif text-sm font-semibold text-[#142236]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="sales-responsibilities-title"
        className="bg-[#FFFBF2] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              What You&apos;ll Do
            </p>
            <h2
              id="sales-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Make Every Customer Conversation Count
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Take ownership of the customer journey from the first
              conversation to the final booking.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {salesResponsibilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-amber-400"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-500">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#142236]">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="sales-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              What We Look For
            </p>
            <h2
              id="sales-qualities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              You Don&apos;t Need To Know Everything
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              What matters most is your attitude, communication and willingness
              to learn.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {salesQualities.map((item, index) => (
              <article
                key={item.title}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-sm font-bold text-amber-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif font-semibold text-[#142236]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="sales-growth-title"
        className="bg-[#FFFBF2] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Career Growth
            </p>
            <h2
              id="sales-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Grow As You Grow With Us
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Build your sales skills, take greater ownership and progress into
              leadership opportunities.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {salesGrowthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < salesGrowthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-amber-300 lg:block"
                  />
                )}
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-amber-500 font-serif text-lg font-bold text-[#142236] shadow-md shadow-amber-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif font-bold text-[#142236]">
                  {step.title}
                </h3>
                <p className="mt-2 leading-6 text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

    </>
  );
}