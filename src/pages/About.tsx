import type { IconType } from "react-icons";
import { FaAws, FaGithub, FaLinkedin } from "react-icons/fa";
import {
  HiArrowLeft,
  HiArrowUpRight,
  HiOutlineAcademicCap,
  HiOutlineCalendarDays,
  HiOutlineDocumentArrowDown,
  HiOutlineUser,
} from "react-icons/hi2";
import { SiGmail } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import ProfilePhoto from "../assets/profile.jpg";

interface EducationItem {
  degree: string;
  specialization?: string;
  institution: string;
  period: string;
  current?: boolean;
}

interface ProfileLink {
  name: string;
  handle: string;
  href: string;
  external?: boolean;
  Icon: IconType;
  iconColor: string;
  hoverBorder: string;
  badgeBg: string;
}

const focusAreas: string[] = [
  "Distributed Systems",
  "Spring Boot Microservices",
  "React Micro-Frontends",
  "Agentic AI",
  "AWS Cloud",
];

const educationList: EducationItem[] = [
  {
    degree: "MSc in Computer Science",
    specialization: "Software Architecture Specialization",
    institution: "University of Moratuwa",
    period: "Jan 2026 – Present",
    current: true,
  },
  {
    degree: "Bachelor of Science in Engineering",
    institution: "University of Moratuwa",
    period: "Oct 2018 – Jul 2023",
  },
];

const profileLinks: ProfileLink[] = [
  {
    name: "Gmail",
    handle: "thisarusupun1314@gmail.com",
    href: "mailto:thisarusupun1314@gmail.com",
    Icon: SiGmail,
    iconColor: "text-[#EA4335]",
    hoverBorder: "hover:border-rose-300",
    badgeBg: "bg-rose-50",
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/thisarusupun",
    href: "https://www.linkedin.com/in/thisarusupun",
    external: true,
    Icon: FaLinkedin,
    iconColor: "text-[#0A66C2]",
    hoverBorder: "hover:border-sky-300",
    badgeBg: "bg-sky-50",
  },
  {
    name: "GitHub",
    handle: "github.com/thisarusupun",
    href: "https://www.github.com/thisarusupun",
    external: true,
    Icon: FaGithub,
    iconColor: "text-slate-900",
    hoverBorder: "hover:border-slate-300",
    badgeBg: "bg-slate-100",
  },
];

function About() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900">
      {/* Subtle ambient background washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-16 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1240px] flex-col justify-between px-5 py-6 sm:px-8 sm:py-7 lg:px-12 lg:py-8">
        <div>
          {/* Top Action Row */}
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <HiArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Home
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-violet-700 shadow-sm backdrop-blur-md">
              <HiOutlineUser className="h-4 w-4" aria-hidden="true" />
              Profile
            </span>
          </div>

          {/* Compact Header */}
          <header className="mx-auto mb-6 max-w-2xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              About Me
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500 sm:text-base">
              A glimpse into who I am, my academic background, and where to
              reach me.
            </p>
          </header>

          {/* Main 2-Tile Grid */}
          <section
            aria-label="About me and education"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
          >
            {/* TILE 1: A BIT OF ME */}
            <div className="group relative flex min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-violet-500/30 via-indigo-400/20 to-fuchsia-400/30 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-85 group-hover:blur-2xl"
                aria-hidden="true"
              />

              <article className="relative flex w-full min-w-0 flex-col justify-start overflow-hidden rounded-[28px] border border-white/95 bg-gradient-to-br from-white via-violet-50/50 to-indigo-50/80 p-6 shadow-[0_14px_38px_-14px_rgba(99,102,241,0.25)] backdrop-blur-xl sm:p-7">
                {/* Avatar + Name Header */}
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <div className="rounded-full bg-gradient-to-tr from-violet-500 via-indigo-500 to-fuchsia-400 p-[3px] shadow-lg shadow-indigo-500/25">
                      <img
                        src={ProfilePhoto}
                        alt="Thisaru Supun"
                        className="h-18 w-18 rounded-full bg-white object-cover object-top sm:h-20 sm:w-20"
                      />
                    </div>
                    <span
                      className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 shadow-sm"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block rounded-full border border-violet-200/80 bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
                      Myself
                    </span>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      Thisaru Supun
                    </h2>
                    <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
                      Software Engineer @ Pearson
                    </p>
                  </div>
                </div>

                {/* Bio */}
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  I am a curious, dedicated software engineer passionate about
                  clean architecture, distributed systems, and building reliable
                  products at scale. From Java Spring Boot microservices and
                  React micro-frontends to cloud-native AWS deployments and
                  agentic AI workflows, I enjoy turning complex engineering
                  challenges into clean, maintainable solutions.
                </p>

                {/* Focus Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-violet-200/80 bg-white/85 px-2.5 py-1 text-[11px] font-bold text-violet-800"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* Resume Button */}
                <div className="mt-auto pt-5">
                  <a
                    href="/cv.pdf"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                  >
                    <HiOutlineDocumentArrowDown
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                    View Resume
                  </a>
                </div>
              </article>
            </div>

            {/* TILE 2: EDUCATION & CERTIFICATION */}
            <div className="group relative flex min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-emerald-400/30 via-teal-400/20 to-cyan-400/30 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-85 group-hover:blur-2xl"
                aria-hidden="true"
              />

              <article className="relative flex w-full min-w-0 flex-col justify-start overflow-hidden rounded-[28px] border border-white/95 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/80 p-6 shadow-[0_14px_38px_-14px_rgba(16,185,129,0.25)] backdrop-blur-xl sm:p-7">
                {/* Tile Header */}
                <div className="mb-4 flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30">
                    <HiOutlineAcademicCap
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      Education
                    </h2>
                    <p className="text-xs text-slate-500 sm:text-sm">
                      Academic background &amp; certification
                    </p>
                  </div>
                </div>

                {/* Education Cards */}
                <div className="space-y-3">
                  {educationList.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-white/95 bg-white/85 px-4 py-3.5 shadow-[0_6px_18px_-8px_rgba(16,185,129,0.18)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                            {edu.degree}
                          </h3>
                          {edu.specialization && (
                            <p className="mt-0.5 text-xs font-semibold text-teal-700">
                              {edu.specialization}
                            </p>
                          )}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            edu.current
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-slate-200 bg-slate-50 text-slate-600"
                          }`}
                        >
                          <HiOutlineCalendarDays
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {edu.institution}
                      </p>
                    </div>
                  ))}

                  {/* Certification */}
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-white/85 px-4 py-3.5 shadow-[0_6px_18px_-8px_rgba(245,158,11,0.16)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#FF9900]">
                      <FaAws className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        Certification
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        AWS Academy Graduate – Data Engineering
                      </h3>
                      <p className="text-xs text-slate-500">
                        Amazon Web Services (AWS) Training &amp; Certification
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>

        {/* Direct Profile Links (No Tile Wrapper) */}
        <nav
          aria-label="Contact and social profiles"
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {profileLinks.map(
            ({
              name,
              handle,
              href,
              external,
              Icon,
              iconColor,
              hoverBorder,
              badgeBg,
            }) => (
              <a
                key={name}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`group/link inline-flex items-center gap-3 rounded-full border border-white/95 bg-white/85 py-2 pl-2.5 pr-4 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.2)] ${hoverBorder}`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${badgeBg}`}
                >
                  <Icon className={`h-4 w-4 ${iconColor}`} aria-hidden="true" />
                </span>
                <div className="min-w-0 text-left">
                  <p className="text-xs font-extrabold leading-tight text-slate-900">
                    {name}
                  </p>
                  <p className="max-w-[200px] truncate text-[11px] font-medium text-slate-500">
                    {handle}
                  </p>
                </div>
                <HiArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-slate-800"
                  aria-hidden="true"
                />
              </a>
            ),
          )}
        </nav>
      </div>
    </main>
  );
}

export default About;
