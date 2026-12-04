import {
  FaChartLine,
  FaCheck,
  FaClipboardList,
  FaComments,
  FaDoorOpen,
  FaFileAlt,
  FaHandshake,
  FaHeart,
  FaLightbulb,
  FaLock,
  FaSearch,
  FaUserCheck,
  FaUsers,
} from "react-icons/fa";

const hrBenefits = [
  {
    icon: FaUsers,
    title: "Talent Acquisition",
    subtitle: "Find and attract the right people for our teams.",
  },
  {
    icon: FaChartLine,
    title: "Employee Growth",
    subtitle: "Support learning, development and career progression.",
  },
  {
    icon: FaHeart,
    title: "Employee Experience",
    subtitle: "Make every stage of the employee journey meaningful.",
  },
  {
    icon: FaHandshake,
    title: "Healthy Culture",
    subtitle: "Build a workplace based on trust and collaboration.",
  },
];

const hrResponsibilities = [
  {
    icon: FaSearch,
    title: "Talent Acquisition",
    description:
      "Coordinate recruitment activities, screen candidates and help bring the right talent into the organisation.",
  },
  {
    icon: FaDoorOpen,
    title: "Employee Onboarding",
    description:
      "Make the joining experience smooth, organised and welcoming for every new employee.",
  },
  {
    icon: FaComments,
    title: "Employee Engagement",
    description:
      "Support initiatives that strengthen communication, collaboration and employee satisfaction.",
  },
  {
    icon: FaFileAlt,
    title: "HR Operations",
    description:
      "Maintain HR records, coordinate documentation and support day-to-day HR processes.",
  },
  {
    icon: FaChartLine,
    title: "Performance Support",
    description:
      "Assist teams with performance processes, feedback cycles and employee development activities.",
  },
  {
    icon: FaUsers,
    title: "Culture & Communication",
    description:
      "Help create an open, respectful and collaborative workplace culture.",
  },
];

const hrQualities = [
  { icon: FaComments, title: "Strong Communication" },
  { icon: FaUsers, title: "People Skills" },
  { icon: FaUserCheck, title: "Hiring Mindset" },
  { icon: FaClipboardList, title: "Organisation Skills" },
  { icon: FaLock, title: "Confidentiality" },
  { icon: FaLightbulb, title: "Problem Solving" },
];

const hrGrowthSteps = [
  {
    title: "HR Executive",
    description: "Learn HR operations and support everyday people processes.",
  },
  {
    title: "Senior HR Executive",
    description: "Own larger HR activities and work closely with teams.",
  },
  {
    title: "HR Manager",
    description: "Lead HR initiatives and contribute to business decisions.",
  },
  {
    title: "People & Culture Lead",
    description:
      "Shape culture, people strategy and organisational growth.",
  },
];

export function HrCareerBenefits() {
  return (
    <section
      aria-label="Human Resources team benefits"
      className="border-t-4 border-[#65C900] bg-gradient-to-b from-[#F0FFD9] to-white px-4 pb-10 pt-5 font-serif sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(20,34,54,0.1)] sm:grid-cols-2 lg:grid-cols-4">
        {hrBenefits.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-col items-center border-b border-slate-200 px-5 py-6 text-center last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FFD9] text-[#65C900]">
                <Icon size={18} aria-hidden />
              </span>
              <h3 className="mt-4 font-serif text-base text-[#142236]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function HrCareerSections() {
  return (
    <>
      <section
        aria-labelledby="hr-opportunity-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              The Opportunity
            </p>
            <h2
              id="hr-opportunity-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              Make people your priority.
            </h2>
            <div className="mt-6 rounded-r-2xl border-l-4 border-[#65C900] bg-[#F5FFE8] p-6">
              <h3 className="font-serif font-semibold text-[#142236]">
                Human Resources at Urban Cruise
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                You will play an important role in building teams, supporting
                employees and strengthening the culture behind our growing
                organisation.
              </p>
            </div>
          </div>

          <div>
            <p className="leading-7 text-[#142236]">
              As part of our HR team, you will work closely with employees and
              business teams to create a smooth, professional and positive
              workplace experience.
            </p>
            <p className="mt-5 leading-7 text-[#142236]">
              From hiring new talent and onboarding employees to engagement,
              HR operations and employee support, your work will directly
              influence how our people experience Urban Cruise.
            </p>
            <p className="mt-5 leading-7 text-[#142236]">
              This role is ideal for someone who enjoys working with people,
              communicates clearly, stays organised and wants to grow in a
              dynamic business environment.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Work with multiple teams and stakeholders",
                "Participate in recruitment activities",
                "Improve employee experience",
                "Support HR policies and processes",
                "Coordinate onboarding activities",
                "Grow with a fast-moving organisation",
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
        aria-labelledby="hr-responsibilities-title"
        className="bg-[#F7FFF4] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What You&apos;ll Do
            </p>
            <h2
              id="hr-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              Create impact beyond the job title.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              HR at Urban Cruise is about more than paperwork. You&apos;ll help
              people join, grow, perform and feel connected to the organisation.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hrResponsibilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="relative overflow-hidden rounded-2xl border border-[#DFE9D5] bg-white p-6 transition-colors hover:border-[#65C900]"
                >
                  <span className="pointer-events-none absolute -bottom-5 -right-4 h-20 w-20 rounded-full bg-[#F0FFD9]" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0FFD9] text-xl text-[#65C900]">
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
        aria-labelledby="hr-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              What We Look For
            </p>
            <h2
              id="hr-qualities-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              Bring empathy. Build trust. Stay organised.
            </h2>
            <div className="mt-6 rounded-2xl bg-[#F5FFE8] p-5">
              <p className="text-sm leading-6 text-[#142236]">
                You don&apos;t need to know everything on day one.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                We value people who are curious, responsible, approachable and
                willing to learn while taking ownership of their work.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {hrQualities.map((item) => {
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
        aria-labelledby="hr-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#65C900]">
              Your Growth
            </p>
            <h2
              id="hr-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Grow with the people around you.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Build your HR career by taking ownership, learning from teams and
              gradually stepping into larger responsibilities.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {hrGrowthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < hrGrowthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-[#B7D99A] lg:block"
                  />
                )}
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#65C900] font-serif text-lg text-[#142236]">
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
