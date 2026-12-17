import {
  HiArrowLeft,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

interface ExperienceNode {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  monogram: string;
  description: string;
  highlights: string[];
  logoGradient: string;
  auraGradient: string;
  branchColor: string;
  nodeRing: string;
  nodeDot: string;
  badgeClasses: string;
  tagClasses: string;
}

const experienceNodes: ExperienceNode[] = [
  {
    id: "pearson",
    company: "Pearson",
    role: "Software Engineer",
    period: "Sep 2025 – Present",
    current: true,
    monogram: "P",
    description:
      "Architecting Java Spring Boot BFF and event-driven Kafka microservices alongside React Module Federation micro-frontends and FastAPI agentic AI services, deployed on AWS with Terraform, GitLab CI/CD, and OpenTelemetry observability.",
    highlights: [
      "Spring Boot",
      "Kafka",
      "React MFEs",
      "FastAPI & AI",
      "AWS & Terraform",
      "OpenTelemetry",
    ],
    logoGradient: "from-[#005a70] via-[#007fa3] to-emerald-500",
    auraGradient: "from-emerald-400/30 via-teal-400/20 to-cyan-400/30",
    branchColor: "from-emerald-500 to-teal-400",
    nodeRing: "ring-emerald-400/35 border-emerald-500",
    nodeDot: "bg-emerald-500",
    badgeClasses:
      "border-emerald-200/90 bg-emerald-50/90 text-emerald-700",
    tagClasses: "border-teal-200/80 bg-teal-50/70 text-teal-800",
  },
  {
    id: "high-techx",
    company: "High TechX Solutions",
    role: "Associate Software Engineer",
    period: "Aug 2024 – Aug 2025",
    monogram: "HTX",
    description:
      "Led migration of a legacy monolith to Spring Boot microservices with JWT auth, redesigned schemas from MS SQL to MySQL, automated Docker & AWS deployments via GitHub Actions, and built multi-language React/Redux UIs with Jasper Reports.",
    highlights: [
      "Spring Boot",
      "MySQL",
      "React & Redux",
      "Docker & AWS",
      "GitHub Actions",
      "Jasper Reports",
    ],
    logoGradient: "from-blue-600 via-indigo-500 to-cyan-500",
    auraGradient: "from-blue-400/30 via-indigo-400/20 to-sky-400/30",
    branchColor: "from-indigo-500 to-blue-400",
    nodeRing: "ring-indigo-400/35 border-indigo-500",
    nodeDot: "bg-indigo-500",
    badgeClasses: "border-indigo-200/90 bg-indigo-50/90 text-indigo-700",
    tagClasses: "border-indigo-200/80 bg-indigo-50/70 text-indigo-800",
  },
  {
    id: "beefam",
    company: "BeeFam",
    role: "Software Engineer",
    period: "Prior Experience",
    monogram: "BF",
    description:
      "Contributed to full-stack product engineering, crafting responsive user interfaces, reliable backend APIs, and smooth feature delivery in a collaborative team environment.",
    highlights: ["Full-Stack", "TypeScript", "React", "REST APIs"],
    logoGradient: "from-amber-400 via-orange-400 to-yellow-500",
    auraGradient: "from-amber-400/30 via-orange-400/20 to-yellow-400/30",
    branchColor: "from-amber-500 to-orange-400",
    nodeRing: "ring-amber-400/35 border-amber-500",
    nodeDot: "bg-amber-500",
    badgeClasses: "border-amber-200/90 bg-amber-50/90 text-amber-800",
    tagClasses: "border-amber-200/80 bg-amber-50/70 text-amber-800",
  },
];

function Experience() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900">
      {/* Subtle ambient background washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        {/* Minimal Back Action (No Top/Side Bar) */}
        <div className="mb-8 flex items-center justify-between sm:mb-10">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <HiArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Home
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-700 shadow-sm backdrop-blur-md">
            <HiOutlineBriefcase className="h-4 w-4" aria-hidden="true" />
            Career Tree
          </span>
        </div>

        {/* Page Title */}
        <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Experience
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 sm:text-lg">
            Roles, periods, and engineering milestones branching from my current
            work back through earlier teams.
          </p>
        </header>

        {/* Modern Tree Showcase */}
        <section
          aria-label="Work experience tree"
          className="relative mx-auto max-w-5xl pb-8"
        >
          {/* Central Trunk (Left on mobile, Center on md+) */}
          <div
            className="pointer-events-none absolute bottom-4 left-5 top-2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-emerald-500 via-indigo-400 to-amber-400/70 md:left-1/2"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-4 left-5 top-2 w-2 -translate-x-1/2 rounded-full bg-gradient-to-b from-emerald-400/35 via-indigo-400/25 to-amber-400/25 blur-sm md:left-1/2"
            aria-hidden="true"
          />

          {/* Top Trunk Crown Dot */}
          <div
            className="pointer-events-none absolute left-5 top-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-emerald-500 shadow-md shadow-emerald-500/40 md:left-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 pt-8 sm:space-y-12 md:space-y-14">
            {experienceNodes.map((item, idx) => {
              const isLeftBranch = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2"
                >
                  {/* Trunk Junction Node */}
                  <div
                    className="pointer-events-none absolute left-5 top-10 z-20 -translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <div
                      className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white shadow-md ring-4 ${item.nodeRing}`}
                    >
                      {item.current && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                      )}
                      <span
                        className={`relative h-2.5 w-2.5 rounded-full ${item.nodeDot}`}
                      />
                    </div>
                  </div>

                  {/* Mobile Horizontal Branch Connector */}
                  <div
                    className={`pointer-events-none absolute left-5 top-[51px] h-[2px] w-7 bg-gradient-to-r ${item.branchColor} md:hidden`}
                    aria-hidden="true"
                  />

                  {/* Desktop Horizontal Branch Arm */}
                  <div
                    className={`pointer-events-none absolute top-1/2 hidden h-[2px] w-10 -translate-y-1/2 bg-gradient-to-r ${item.branchColor} md:block ${
                      isLeftBranch
                        ? "right-1/2 mr-3 bg-gradient-to-l"
                        : "left-1/2 ml-3"
                    }`}
                    aria-hidden="true"
                  />

                  {/* Card Column */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeftBranch
                        ? "md:col-start-1 md:pr-13"
                        : "md:col-start-2 md:pl-13"
                    }`}
                  >
                    <article className="group relative">
                      {/* Soft Colored Gradient Shadow */}
                      <div
                        className={`pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-br ${item.auraGradient} opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-90 group-hover:blur-2xl`}
                        aria-hidden="true"
                      />

                      <div className="relative overflow-hidden rounded-[24px] border border-white/95 bg-white/90 p-6 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1 sm:p-7">
                        {/* Card Top: Square Company Logo + Role & Company */}
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.logoGradient} text-white shadow-md sm:h-14 sm:w-14`}
                          >
                            <span className="text-lg font-black tracking-tight sm:text-xl">
                              {item.monogram}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                              {item.role}
                            </h2>
                            <p className="mt-0.5 text-sm font-bold text-slate-600">
                              {item.company}
                            </p>

                            {/* Period pill shown inside card on mobile */}
                            <div
                              className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold md:hidden ${item.badgeClasses}`}
                            >
                              <HiOutlineCalendarDays
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>{item.period}</span>
                            </div>
                          </div>
                        </div>

                        {/* Short Description */}
                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                          {item.description}
                        </p>

                        {/* Tech / Focus Pills */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.highlights.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${item.tagClasses}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Opposite Branch Period Marker (Desktop md+) */}
                  <div
                    className={`hidden md:flex ${
                      isLeftBranch
                        ? "md:col-start-2 md:row-start-1 md:justify-start md:pl-10"
                        : "md:col-start-1 md:row-start-1 md:justify-end md:pr-10"
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-sm backdrop-blur-md ${item.badgeClasses}`}
                    >
                      <HiOutlineCalendarDays
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      <span>{item.period}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Trunk Root Dot */}
          <div
            className="pointer-events-none absolute bottom-1 left-5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-white bg-amber-400 shadow-md shadow-amber-400/40 md:left-1/2"
            aria-hidden="true"
          />
        </section>
      </div>
    </main>
  );
}

export default Experience;
