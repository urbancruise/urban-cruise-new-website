import {
  FaCalculator,
  FaChartLine,
  FaCheck,
  FaClipboardList,
  FaComments,
  FaFileAlt,
  FaLock,
  FaSearch,
  FaShieldAlt,
} from "react-icons/fa";

const financeBenefits = [
  {
    icon: FaFileAlt,
    title: "Financial Records",
    subtitle: "Keep transactions and records accurate and organised.",
  },
  {
    icon: FaClipboardList,
    title: "Billing & Payments",
    subtitle: "Support smooth billing, invoices and payment tracking.",
  },
  {
    icon: FaChartLine,
    title: "Financial Reporting",
    subtitle: "Help prepare clear reports for business decisions.",
  },
  {
    icon: FaShieldAlt,
    title: "Accuracy & Compliance",
    subtitle: "Follow processes and handle financial information responsibly.",
  },
];

const financeResponsibilities = [
  {
    icon: FaFileAlt,
    title: "Accounting & Bookkeeping",
    description:
      "Assist in recording daily transactions and keeping accounting records organised and up to date.",
  },
  {
    icon: FaClipboardList,
    title: "Billing & Invoicing",
    description:
      "Support invoice preparation, billing records and coordination related to outstanding payments.",
  },
  {
    icon: FaCalculator,
    title: "Payments & Expenses",
    description:
      "Help track incoming payments, business expenses and supporting financial documentation.",
  },
  {
    icon: FaChartLine,
    title: "Financial Reporting",
    description:
      "Organise financial data and assist with routine summaries and reports for the team.",
  },
  {
    icon: FaCheck,
    title: "Reconciliation Support",
    description:
      "Assist with checking financial entries, matching records and identifying discrepancies for review.",
  },
  {
    icon: FaClipboardList,
    title: "Documentation & Coordination",
    description:
      "Maintain organised financial documents and coordinate with relevant teams when information is needed.",
  },
];

const financeQualities = [
  { icon: FaCalculator, title: "Comfort with Numbers" },
  { icon: FaSearch, title: "Attention to Detail" },
  { icon: FaFileAlt, title: "Excel & Data Handling" },
  { icon: FaClipboardList, title: "Organisation Skills" },
  { icon: FaLock, title: "Confidentiality" },
  { icon: FaComments, title: "Team Communication" },
];

const financeGrowthSteps = [
  {
    title: "Accounts Executive",
    description: "Build your foundation in daily accounting and financial records.",
  },
  {
    title: "Senior Accounts Executive",
    description: "Manage broader accounting activities and reporting tasks.",
  },
  {
    title: "Accounts Manager",
    description: "Coordinate financial operations and support stronger processes.",
  },
  {
    title: "Finance Lead",
    description: "Contribute to financial planning, controls and business decisions.",
  },
];

export function FinanceCareerBenefits() {
  return (
    <section
      aria-label="Finance and accounting team benefits"
      className="border-t-4 border-[#65C900] bg-gradient-to-b from-[#F0FFD9] to-white px-4 pb-10 pt-5 font-serif sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(20,34,54,0.1)] sm:grid-cols-2 lg:grid-cols-4">
        {financeBenefits.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-col items-start border-b border-slate-200 px-5 py-6 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FFD9] text-[#65C900]">
                <Icon size={17} aria-hidden />
              </span>
              <h3 className="mt-3 font-serif text-sm text-[#142236]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function FinanceCareerSections() {
  return (
    <>
      <section
        aria-labelledby="finance-opportunity-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              The Opportunity
            </p>
            <h2
              id="finance-opportunity-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              Make every number count.
            </h2>
            <div className="mt-6 rounded-r-2xl border-l-4 border-[#65C900] bg-[#F5FFE8] p-6">
              <h3 className="font-serif font-semibold text-[#142236]">
                Finance &amp; Accounting at Urban Cruise
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                Support the financial processes that help our teams work
                efficiently and our business move forward with confidence.
              </p>
            </div>
          </div>

          <div>
            <p className="leading-7 text-[#142236]">
              The Finance &amp; Accounting team helps maintain the financial
              foundation of Urban Cruise. From recording transactions and
              managing invoices to tracking payments and preparing reports,
              every detail matters.
            </p>
            <p className="mt-5 leading-7 text-[#142236]">
              You will work with internal teams to organise financial
              information, support routine accounting activities and help
              ensure that records are maintained clearly and accurately.
            </p>
            <p className="mt-5 leading-7 text-[#142236]">
              This opportunity is suited to someone who is organised,
              detail-oriented, comfortable working with numbers and eager to
              learn in a growing business.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Maintain accurate financial records",
                "Assist with invoices and billing",
                "Track payments and expenses",
                "Support financial reporting",
                "Coordinate with internal teams",
                "Handle financial data responsibly",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-[#DFE9D5] bg-[#FCFEFA] px-4 py-3 text-sm text-[#142236]"
                >
                  <FaCheck
                    size={14}
                    aria-hidden
                    className="shrink-0 text-[#65C900]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="finance-responsibilities-title"
        className="bg-[#F7FAF5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What You&apos;ll Do
            </p>
            <h2
              id="finance-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Bring clarity to every transaction.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Contribute to reliable financial operations through careful
              record-keeping, organised processes and timely coordination.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {financeResponsibilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="relative overflow-hidden rounded-2xl border border-[#DFE9D5] bg-white p-6 transition-colors hover:border-[#65C900]"
                >
                  <span className="pointer-events-none absolute -bottom-5 -right-4 h-20 w-20 rounded-full bg-[#F0FFD9]" />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FFD9] text-xl text-[#65C900]">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="relative mt-4 font-serif text-lg font-bold text-[#142236]">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="finance-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What We Look For
            </p>
            <h2
              id="finance-qualities-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              Think clearly. Work accurately.
            </h2>
            <div className="mt-6 rounded-2xl bg-[#F5FFE8] p-5">
              <p className="text-sm leading-6 text-[#142236]">
                Careful work makes a real difference.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                We value people who take ownership, pay attention to details,
                respect confidentiality and are willing to learn and improve
                their skills.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {financeQualities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-2xl border border-[#DFE9D5] bg-[#FCFEFA] p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FFD9] text-[#65C900]">
                    <Icon size={17} aria-hidden />
                  </span>
                  <h3 className="font-serif text-sm font-semibold text-[#142236]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="finance-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              Your Growth
            </p>
            <h2
              id="finance-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Build your career with confidence.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Develop your accounting knowledge, take ownership of your work
              and grow towards greater responsibility as your skills and
              experience progress.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {financeGrowthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < financeGrowthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-[#B7D99A] lg:block"
                  />
                )}
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#F0F9E5] bg-white font-serif text-lg font-bold text-[#4D9C00] shadow-sm">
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
