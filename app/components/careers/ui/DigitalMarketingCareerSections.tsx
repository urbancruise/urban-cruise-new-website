import {
  FaBullhorn,
  FaChartLine,
  FaChartPie,
  FaCheck,
  FaLightbulb,
  FaPen,
  FaSearch,
  FaShareAlt,
  FaUsers,
} from "react-icons/fa";

const marketingHighlights = [
  {
    icon: FaSearch,
    title: "SEO",
    description: "Help customers find us.",
  },
  {
    icon: FaBullhorn,
    title: "Campaigns",
    description: "Reach the right audience.",
  },
  {
    icon: FaShareAlt,
    title: "Social Media",
    description: "Build our digital presence.",
  },
  {
    icon: FaChartLine,
    title: "Analytics",
    description: "Measure what works.",
  },
];

const marketingResponsibilities = [
  {
    icon: FaSearch,
    title: "SEO & Website Growth",
    description:
      "Improve website visibility, keyword rankings, content quality and organic traffic across Urban Cruise travel pages.",
  },
  {
    icon: FaBullhorn,
    title: "Digital Campaigns",
    description:
      "Support and manage campaigns across platforms to reach relevant audiences and generate quality enquiries.",
  },
  {
    icon: FaUsers,
    title: "Social Media",
    description:
      "Help plan, create and publish engaging content across social platforms while growing audience engagement.",
  },
  {
    icon: FaPen,
    title: "Content Marketing",
    description:
      "Create useful and engaging content for travel audiences, campaigns, landing pages and social media.",
  },
  {
    icon: FaChartLine,
    title: "Analytics & Reporting",
    description:
      "Monitor traffic, campaign performance, leads and other important metrics to understand what is working.",
  },
  {
    icon: FaLightbulb,
    title: "Ideas & Experiments",
    description:
      "Bring new ideas, test different approaches and continuously look for better ways to grow the Urban Cruise brand.",
  },
];

const marketingQualities = [
  {
    title: "SEO Understanding",
    description: "Interest in search engines, keywords and website growth.",
  },
  {
    title: "Content & Creativity",
    description: "Write and think of content that people want to engage with.",
  },
  {
    title: "Social Media",
    description: "Understand trends, platforms and audience behaviour.",
  },
  {
    title: "Analytical Thinking",
    description: "Use numbers and data to understand campaign performance.",
  },
  {
    title: "Performance Mindset",
    description: "Focus on traffic, leads, conversions and measurable results.",
  },
  {
    title: "Learning Mindset",
    description: "Stay updated with changing digital trends and platforms.",
  },
];

const marketingGrowthSteps = [
  {
    title: "Digital Marketing Executive",
    description: "Learn digital channels, campaigns, content and analytics.",
  },
  {
    title: "Senior Executive",
    description: "Own campaigns, channels and measurable marketing outcomes.",
  },
  {
    title: "Digital Marketing Lead",
    description: "Lead campaigns, strategy and marketing initiatives.",
  },
  {
    title: "Marketing Manager",
    description: "Drive digital strategy, teams and overall brand growth.",
  },
];

export default function DigitalMarketingCareerSections() {
  return (
    <>
      <section
        aria-labelledby="digital-marketing-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              The Digital Marketing Role
            </p>
            <h2
              id="digital-marketing-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              Turn ideas into{" "}
              <span className="text-amber-500">digital growth.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              At Urban Cruise, Digital Marketing is about more than posting
              content. You will help people discover our travel services,
              understand our brand and take the next step towards booking.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              You will work across different digital channels and learn how
              creative ideas, data and customer behaviour come together to
              create measurable business results.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Plan and execute digital marketing campaigns",
                "Improve website visibility through SEO",
                "Create engaging social media and marketing content",
                "Track campaigns, traffic, leads and performance",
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
                <FaChartPie aria-hidden />
              </span>
              <h3 className="font-serif text-xl font-bold text-[#142236]">
                What makes Digital Marketing exciting?
              </h3>
            </div>
            <p className="mt-6 leading-7 text-[#142236]">
              Every campaign gives you a chance to experiment, learn and
              improve. You will see how content, search, social media and
              performance marketing can turn attention into real customers.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {marketingHighlights.map((item) => {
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
        aria-labelledby="digital-marketing-responsibilities-title"
        className="bg-[#FFFBF2] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              What You&apos;ll Do
            </p>
            <h2
              id="digital-marketing-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Build Our Digital Presence
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Work across multiple digital channels and help Urban Cruise
              connect with more travellers.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {marketingResponsibilities.map((item) => {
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
        aria-labelledby="digital-marketing-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              What We Look For
            </p>
            <h2
              id="digital-marketing-qualities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Curiosity Matters More Than Perfection
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              You do not need to know every marketing tool from day one. We
              value curiosity, creativity and the willingness to learn.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {marketingQualities.map((item, index) => (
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
        aria-labelledby="digital-marketing-growth-title"
        className="bg-[#FFFBF2] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Career Growth
            </p>
            <h2
              id="digital-marketing-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Build Your Digital Marketing Career
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Develop expertise across channels, take ownership of campaigns
              and grow towards digital marketing leadership.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {marketingGrowthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < marketingGrowthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-amber-300 lg:block"
                  />
                )}
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-amber-500 font-serif text-lg font-bold text-[#142236] shadow-md shadow-amber-200">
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
