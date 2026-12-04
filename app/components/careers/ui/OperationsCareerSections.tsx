import {
  FaBus,
  FaCalendarCheck,
  FaChartLine,
  FaCheck,
  FaClipboardCheck,
  FaHeadset,
  FaLightbulb,
  FaRoute,
  FaUsers,
} from "react-icons/fa";

const operationsHighlights = [
  {
    icon: FaCalendarCheck,
    title: "Trip Coordination",
    description: "Keep every journey organised.",
  },
  {
    icon: FaBus,
    title: "Vehicle Management",
    description: "Coordinate drivers and vehicles.",
  },
  {
    icon: FaUsers,
    title: "Teamwork",
    description: "Work across multiple teams.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    description: "Build practical operations skills.",
  },
];

const operationsResponsibilities = [
  {
    icon: FaRoute,
    title: "Trip Planning",
    description:
      "Review trip requirements, schedules and coordination details to keep journeys on track.",
  },
  {
    icon: FaBus,
    title: "Vehicle Coordination",
    description:
      "Coordinate vehicle availability, driver details and timely trip execution.",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    description:
      "Help address customer questions and communicate operational updates clearly.",
  },
  {
    icon: FaUsers,
    title: "Team Coordination",
    description:
      "Collaborate with sales, vendors, drivers and internal stakeholders.",
  },
  {
    icon: FaClipboardCheck,
    title: "Quality Checks",
    description:
      "Verify trip information and help maintain operational standards.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solving",
    description:
      "Respond to unexpected changes calmly and identify practical solutions.",
  },
];

const operationsQualities = [
  {
    title: "Communication",
    description: "Clear and professional coordination with customers and teams.",
  },
  {
    title: "Organisation",
    description: "Ability to manage schedules, information and priorities.",
  },
  {
    title: "Problem Solving",
    description: "A practical approach to changing plans and daily challenges.",
  },
  {
    title: "Attention to Detail",
    description: "Careful checking of bookings, timings and trip requirements.",
  },
  {
    title: "Team Collaboration",
    description: "Willingness to work with different teams and partners.",
  },
  {
    title: "Learning Mindset",
    description: "Openness to feedback, tools and improved processes.",
  },
];

const operationsGrowthSteps = [
  {
    title: "Operations Executive",
    description: "Learn trip coordination and daily processes.",
  },
  {
    title: "Senior Executive",
    description: "Handle complex trips and take more ownership.",
  },
  {
    title: "Team Leader",
    description: "Support team performance and process quality.",
  },
  {
    title: "Operations Manager",
    description: "Lead planning, coordination and improvements.",
  },
];

export default function OperationsCareerSections() {
  return (
    <>
      <section
        aria-labelledby="operations-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              The Operations Role
            </p>
            <h2
              id="operations-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              <span className="text-red-500">Turn every plan into a </span>
              <span className="text-[#65C900]">smooth journey.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              At Urban Cruise, Operations is where planning meets execution.
              You will help coordinate trips, manage schedules, work with
              vendors and drivers, and ensure every journey is delivered
              smoothly.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              You will work closely with internal teams, customers and
              operational partners to solve problems quickly and keep every
              trip on track.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Coordinate daily trips and travel operations.",
                "Manage vehicle, driver and vendor coordination.",
                "Monitor trip schedules and operational requirements.",
                "Handle customer and team coordination.",
                "Resolve operational issues quickly and effectively.",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-[#142236]"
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

          <div className="rounded-3xl border border-[#E6EDDF] bg-[#F7FAF5] p-6 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-[#142236]">
              What makes Operations exciting?
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              Every day brings a new challenge. You will coordinate people,
              vehicles and schedules while learning how a travel business
              operates behind the scenes.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {operationsHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Icon
                      size={18}
                      aria-hidden
                      className="text-[#65C900]"
                    />
                    <h4 className="mt-3 font-serif text-sm font-semibold text-[#142236]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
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
        aria-labelledby="operations-responsibilities-title"
        className="bg-[#F7FAF5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What You Will Do
            </p>
            <h2
              id="operations-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Make every detail work together.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Help turn bookings and plans into reliable travel experiences
              through consistent coordination and follow-through.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {operationsResponsibilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#65C900]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FFD9] text-xl text-[#65C900]">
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
        aria-labelledby="operations-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What We Value
            </p>
            <h2
              id="operations-qualities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Skills that help you succeed.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              We value organised, dependable people who communicate clearly and
              are ready to learn.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {operationsQualities.map((item, index) => (
              <article
                key={item.title}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0FFD9] text-xs font-bold text-[#4D9C00]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-sm font-semibold text-[#142236]">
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
        aria-labelledby="operations-growth-title"
        className="bg-[#F7FAF5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              Your Career Journey
            </p>
            <h2
              id="operations-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Grow with every experience.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Build operational knowledge, take ownership and develop into
              roles with greater responsibility.
            </p>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {operationsGrowthSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white px-5 pb-5 pt-6 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#65C900] font-serif font-bold text-[#142236]">
                  {index + 1}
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
