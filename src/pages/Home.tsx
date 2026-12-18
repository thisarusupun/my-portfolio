import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  HiArrowUpRight,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCpuChip,
  HiOutlineFolderOpen,
  HiOutlineMapPin,
  HiOutlineShoppingBag,
  HiOutlineSparkles,
  HiOutlineTicket,
  HiOutlineUser,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import ProfilePhoto from "../assets/profile.jpg";
import Docker from "../assets/skills/docker.png";
import Java from "../assets/skills/java.png";
import Mongo from "../assets/skills/mongo.png";
import MySQL from "../assets/skills/mysql.png";
import ReactJS from "../assets/skills/react.png";
import SpringBoot from "../assets/skills/springboot.png";

interface SkillCard {
  id: string;
  name: string;
  category: string;
  src?: string;
  iconKey?: "aws";
  activeShadow: string;
  accentText: string;
}

interface CompanyCard {
  id: string;
  company: string;
  role: string;
  monogram: string;
  logoGradient: string;
  activeShadow: string;
  accentText: string;
}

interface ProjectPreview {
  name: string;
  tag: string;
  Icon: IconType;
  badgeGradient: string;
  tagColor: string;
}

type OrbitSlot =
  | "center"
  | "right"
  | "left"
  | "back-right"
  | "back-left"
  | "back";

const skillCards: SkillCard[] = [
  {
    id: "java",
    name: "Java",
    category: "Backend",
    src: Java,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(239,68,68,0.38)]",
    accentText: "text-rose-700",
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    category: "Microservices",
    src: SpringBoot,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(34,197,94,0.38)]",
    accentText: "text-emerald-700",
  },
  {
    id: "react",
    name: "React JS",
    category: "Frontend",
    src: ReactJS,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(14,165,233,0.38)]",
    accentText: "text-sky-700",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "NoSQL DB",
    src: Mongo,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(16,185,129,0.38)]",
    accentText: "text-emerald-700",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Relational DB",
    src: MySQL,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(37,99,235,0.38)]",
    accentText: "text-blue-700",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Containers",
    src: Docker,
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(2,132,199,0.38)]",
    accentText: "text-sky-700",
  },
  {
    id: "aws",
    name: "AWS",
    category: "Cloud & DevOps",
    iconKey: "aws",
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(249,115,22,0.4)]",
    accentText: "text-amber-700",
  },
];

// Initial positions: index 0 -> center (Pearson), index 1 -> right (BeeFam), index 2 -> left (High TechX)
const companyCards: CompanyCard[] = [
  {
    id: "pearson",
    company: "Pearson",
    role: "Software Engineer",
    monogram: "P",
    logoGradient: "from-[#005a70] via-[#007fa3] to-emerald-500",
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(0,127,163,0.42)]",
    accentText: "text-teal-700",
  },
  {
    id: "beefam",
    company: "BeeFam",
    role: "Software Engineer",
    monogram: "BF",
    logoGradient: "from-amber-400 via-orange-400 to-yellow-500",
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(245,158,11,0.42)]",
    accentText: "text-amber-700",
  },
  {
    id: "high-techx",
    company: "High TechX",
    role: "Associate Software Engineer",
    monogram: "HTX",
    logoGradient: "from-blue-600 via-indigo-500 to-cyan-500",
    activeShadow: "shadow-[0_18px_36px_-10px_rgba(59,130,246,0.42)]",
    accentText: "text-indigo-700",
  },
];

const companySlotOrder: OrbitSlot[] = ["center", "right", "left"];

function getSkillOrbitSlot(idx: number, step: number, total: number): OrbitSlot {
  const rel = (idx - step + total) % total;
  if (rel === 0) return "center";
  if (rel === 1) return "right";
  if (rel === total - 1) return "left";
  if (rel === 2) return "back-right";
  if (rel === total - 2) return "back-left";
  return "back";
}

const projectPreviews: ProjectPreview[] = [
  {
    name: "E-Commerce",
    tag: "Spring · Kafka",
    Icon: HiOutlineShoppingBag,
    badgeGradient: "from-sky-500 to-blue-600",
    tagColor: "text-sky-600",
  },
  {
    name: "Ride Stream",
    tag: "Event-Driven",
    Icon: HiOutlineMapPin,
    badgeGradient: "from-emerald-500 to-teal-600",
    tagColor: "text-emerald-600",
  },
  {
    name: "Booking API",
    tag: "Go · WebSocket",
    Icon: HiOutlineTicket,
    badgeGradient: "from-amber-500 to-orange-500",
    tagColor: "text-amber-600",
  },
  {
    name: "Codebase AI",
    tag: "RAG · MCP",
    Icon: HiOutlineCpuChip,
    badgeGradient: "from-fuchsia-500 to-violet-600",
    tagColor: "text-violet-600",
  },
];

function Home() {
  const navigate = useNavigate();
  const [orbitStep, setOrbitStep] = useState(0);
  const [skillStep, setSkillStep] = useState(0);

  useEffect(() => {
    let expIntervalId: number | undefined;
    let skillIntervalId: number | undefined;

    const expStartTimer = window.setTimeout(() => {
      setOrbitStep((prev) => (prev + 1) % companyCards.length);
      expIntervalId = window.setInterval(() => {
        setOrbitStep((prev) => (prev + 1) % companyCards.length);
      }, 4000);
    }, 2200);

    const skillStartTimer = window.setTimeout(() => {
      setSkillStep((prev) => (prev + 1) % skillCards.length);
      skillIntervalId = window.setInterval(() => {
        setSkillStep((prev) => (prev + 1) % skillCards.length);
      }, 3200);
    }, 1400);

    return () => {
      window.clearTimeout(expStartTimer);
      window.clearTimeout(skillStartTimer);
      if (expIntervalId !== undefined) {
        window.clearInterval(expIntervalId);
      }
      if (skillIntervalId !== undefined) {
        window.clearInterval(skillIntervalId);
      }
    };
  }, []);

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900 lg:h-[100dvh] lg:overflow-hidden">
      {/* Subtle ambient background color washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-rose-300/20 blur-3xl" />
        <div className="absolute left-1/3 -top-20 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1560px] flex-col p-4 sm:p-6 lg:h-full lg:min-h-0 lg:p-7 xl:p-9">
        <div className="grid min-h-0 w-full flex-1 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-7 xl:gap-8">
          {/* LEFT 1/3 (TOP ON MOBILE): PORTRAIT, NAME & DESIGNATION */}
          <aside className="flex min-h-0 min-w-0 flex-col items-center justify-center py-2 lg:col-span-4 lg:py-4">
            <img
              src={ProfilePhoto}
              alt="Thisaru Supun"
              className="h-72 w-56 rounded-[28px] object-cover object-top shadow-[0_22px_48px_-18px_rgba(15,23,42,0.24)] sm:h-80 sm:w-64 lg:min-h-0 lg:w-full lg:max-w-[340px] lg:flex-1 lg:max-h-[66dvh]"
            />

            <div className="mt-5 shrink-0 text-center sm:mt-6">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl xl:text-[34px]">
                Thisaru Supun
              </h1>
              <p className="mt-1 text-sm font-semibold text-indigo-600 sm:text-base xl:text-lg">
                Software Engineer
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                Pearson · MSc CS @ UoM
              </p>
            </div>
          </aside>

          {/* RIGHT 2/3 (2x2 MATRIX BELOW PHOTO ON MOBILE): FOUR TILES */}
          <section
            aria-label="Portfolio sections"
            className="grid min-h-0 min-w-0 grid-cols-2 grid-rows-2 gap-3.5 sm:gap-5 lg:col-span-8 lg:gap-6 xl:gap-7"
          >
            {/* TILE 1: ABOUT ME */}
            <div className="group relative flex min-h-0 min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-violet-500/35 via-indigo-400/25 to-fuchsia-400/35 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-90 group-hover:blur-2xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => navigate("/about")}
                className="relative flex h-full w-full min-h-[190px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-white via-violet-50/55 to-indigo-50/80 p-3.5 text-left shadow-[0_14px_38px_-14px_rgba(99,102,241,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 sm:rounded-[28px] sm:p-5 lg:min-h-0 lg:p-6 xl:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-violet-400/20 to-fuchsia-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                {/* Header */}
                <div className="relative flex shrink-0 items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md shadow-indigo-500/30 sm:h-10 sm:w-10 sm:rounded-2xl">
                      <HiOutlineUser
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="hidden rounded-full border border-violet-200/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-violet-700 sm:inline-flex">
                      Profile
                    </span>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-violet-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white sm:h-9 sm:w-9">
                    <HiArrowUpRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Preview: Bio & Education Highlights */}
                <div className="relative my-2.5 flex min-h-0 flex-1 flex-col justify-center gap-2">
                  <div className="rounded-xl border border-white/95 bg-white/80 p-2.5 shadow-[0_6px_18px_-8px_rgba(99,102,241,0.18)] backdrop-blur-md sm:rounded-2xl sm:p-3.5">
                    <div className="flex items-center gap-2">
                      <HiOutlineAcademicCap
                        className="h-4 w-4 shrink-0 text-indigo-600"
                        aria-hidden="true"
                      />
                      <p className="truncate text-[11px] font-extrabold text-slate-800 sm:text-xs xl:text-sm">
                        MSc in Computer Science
                      </p>
                    </div>
                    <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500 sm:text-xs">
                      University of Moratuwa · Software Architecture
                    </p>
                  </div>

                  <div className="hidden rounded-xl border border-white/90 bg-white/70 px-3 py-2 backdrop-blur-md sm:block sm:rounded-2xl sm:px-3.5 sm:py-2.5">
                    <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-600 xl:text-xs">
                      Distributed systems, Spring Boot microservices, React
                      micro-frontends, AWS &amp; Agentic AI.
                    </p>
                  </div>
                </div>

                {/* Footer Title */}
                <div className="relative shrink-0">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl xl:text-2xl">
                    About me
                  </h2>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Bio, education, resume &amp; links
                  </p>
                </div>
              </button>
            </div>

            {/* TILE 2: EXPERIENCE */}
            <div className="group relative flex min-h-0 min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-emerald-400/35 via-teal-400/25 to-cyan-400/35 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-90 group-hover:blur-2xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => navigate("/experience")}
                className="relative flex h-full w-full min-h-[190px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/80 p-3.5 text-left shadow-[0_14px_38px_-14px_rgba(16,185,129,0.26)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 sm:rounded-[28px] sm:p-5 lg:min-h-0 lg:p-6 xl:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                {/* Header */}
                <div className="relative flex shrink-0 items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30 sm:h-10 sm:w-10 sm:rounded-2xl">
                      <HiOutlineBriefcase
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="hidden rounded-full border border-emerald-200/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-700 sm:inline-flex">
                      Journey
                    </span>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-emerald-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-400 group-hover:bg-emerald-600 group-hover:text-white sm:h-9 sm:w-9">
                    <HiArrowUpRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Preview: 3 Square Company Cards Smoothly Circling Every 4s */}
                <div className="relative my-1.5 flex min-h-[104px] flex-1 flex-col items-center justify-center sm:min-h-[132px] lg:min-h-0">
                  <div className="relative flex w-full flex-1 items-center justify-center">
                    <div
                      className="pointer-events-none absolute h-14 w-[130px] rounded-full border border-dashed border-emerald-300/70 bg-emerald-100/20 sm:h-20 sm:w-[230px] xl:w-[290px]"
                      aria-hidden="true"
                    />

                    {companyCards.map((item, idx) => {
                      const slotIndex =
                        (idx - orbitStep + companyCards.length) %
                        companyCards.length;
                      const slot = companySlotOrder[slotIndex];
                      const isCenter = slot === "center";

                      return (
                        <div
                          key={item.id}
                          className={`orbit-card orbit-slot-${slot} flex h-[78px] w-[78px] flex-col items-center justify-center rounded-2xl border-2 bg-white/95 px-1.5 py-1.5 backdrop-blur-md sm:h-[106px] sm:w-[106px] sm:px-2.5 sm:py-2 xl:h-[124px] xl:w-[124px] xl:rounded-3xl 2xl:h-[134px] 2xl:w-[134px] ${
                            isCenter
                              ? `border-white ${item.activeShadow} ring-2 ring-emerald-400/40`
                              : "border-white/85 shadow-md"
                          }`}
                        >
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.logoGradient} text-white shadow-sm sm:h-11 sm:w-11 sm:rounded-2xl xl:h-12 xl:w-12`}
                          >
                            <span className="text-xs font-black tracking-tight sm:text-base xl:text-lg">
                              {item.monogram}
                            </span>
                          </div>
                          <p className="mt-1 w-full truncate text-center text-[10px] font-extrabold text-slate-900 sm:mt-1.5 sm:text-xs">
                            {item.company}
                          </p>
                          <p
                            className={`hidden line-clamp-2 w-full text-center text-[9px] font-semibold leading-tight sm:mt-0.5 sm:block xl:text-[10px] ${item.accentText}`}
                          >
                            {item.role}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Position indicator dots */}
                  <div
                    className="mt-1 flex shrink-0 items-center gap-1"
                    aria-hidden="true"
                  >
                    {companyCards.map((item, idx) => (
                      <span
                        key={item.id}
                        className={`h-1 rounded-full transition-all duration-500 sm:h-1.5 ${
                          idx === orbitStep
                            ? "w-4 bg-emerald-500 sm:w-5"
                            : "w-1 bg-emerald-300/70 sm:w-1.5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Footer Title */}
                <div className="relative shrink-0">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl xl:text-2xl">
                    Experience
                  </h2>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Pearson, High TechX &amp; BeeFam
                  </p>
                </div>
              </button>
            </div>

            {/* TILE 3: SKILLS */}
            <div className="group relative flex min-h-0 min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-amber-400/35 via-orange-400/25 to-rose-400/35 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-90 group-hover:blur-2xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => navigate("/skills")}
                className="relative flex h-full w-full min-h-[190px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-white via-amber-50/55 to-orange-50/80 p-3.5 text-left shadow-[0_14px_38px_-14px_rgba(245,158,11,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 sm:rounded-[28px] sm:p-5 lg:min-h-0 lg:p-6 xl:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-amber-400/20 to-rose-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                {/* Header */}
                <div className="relative flex shrink-0 items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/30 sm:h-10 sm:w-10 sm:rounded-2xl">
                      <HiOutlineSparkles
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="hidden rounded-full border border-amber-200/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-700 sm:inline-flex">
                      Tech Stack
                    </span>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-amber-400 group-hover:bg-orange-500 group-hover:text-white sm:h-9 sm:w-9">
                    <HiArrowUpRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Preview: 7-Tech Smooth Circular Switching Carousel */}
                <div className="relative my-1.5 flex min-h-[104px] flex-1 flex-col items-center justify-center sm:min-h-[132px] lg:min-h-0">
                  <div className="relative flex w-full flex-1 items-center justify-center">
                    <div
                      className="pointer-events-none absolute h-14 w-[130px] rounded-full border border-dashed border-amber-300/75 bg-amber-100/20 sm:h-20 sm:w-[230px] xl:w-[290px]"
                      aria-hidden="true"
                    />

                    {skillCards.map((skill, idx) => {
                      const slot = getSkillOrbitSlot(
                        idx,
                        skillStep,
                        skillCards.length,
                      );
                      const isCenter = slot === "center";

                      return (
                        <div
                          key={skill.id}
                          className={`orbit-card orbit-slot-${slot} flex h-[78px] w-[78px] flex-col items-center justify-center rounded-2xl border-2 bg-white/95 px-1.5 py-1.5 backdrop-blur-md sm:h-[106px] sm:w-[106px] sm:px-2.5 sm:py-2 xl:h-[124px] xl:w-[124px] xl:rounded-3xl 2xl:h-[134px] 2xl:w-[134px] ${
                            isCenter
                              ? `border-white ${skill.activeShadow} ring-2 ring-amber-400/45`
                              : "border-white/85 shadow-md"
                          }`}
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-50/90 p-1.5 shadow-inner sm:h-11 sm:w-11 sm:rounded-2xl sm:p-2 xl:h-12 xl:w-12">
                            {skill.iconKey === "aws" ? (
                              <FaAws
                                className="h-6 w-6 text-[#FF9900] sm:h-8 sm:w-8"
                                aria-hidden="true"
                              />
                            ) : (
                              <img
                                src={skill.src}
                                alt=""
                                className="h-full w-full object-contain"
                              />
                            )}
                          </div>
                          <p className="mt-1 w-full truncate text-center text-[10px] font-extrabold text-slate-900 sm:mt-1.5 sm:text-xs">
                            {skill.name}
                          </p>
                          <p
                            className={`hidden w-full truncate text-center text-[9px] font-semibold sm:mt-0.5 sm:block xl:text-[10px] ${skill.accentText}`}
                          >
                            {skill.category}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Position indicator dots */}
                  <div
                    className="mt-1 flex shrink-0 items-center gap-1"
                    aria-hidden="true"
                  >
                    {skillCards.map((skill, idx) => (
                      <span
                        key={skill.id}
                        className={`h-1 rounded-full transition-all duration-500 sm:h-1.5 ${
                          idx === skillStep
                            ? "w-4 bg-amber-500 sm:w-5"
                            : "w-1 bg-amber-300/75 sm:w-1.5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Footer Title */}
                <div className="relative shrink-0">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl xl:text-2xl">
                    Skills
                  </h2>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Java, Spring Boot, React, Docker, AWS &amp; AI
                  </p>
                </div>
              </button>
            </div>

            {/* TILE 4: PROJECTS */}
            <div className="group relative flex min-h-0 min-w-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-sky-400/35 via-blue-500/25 to-indigo-500/35 opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-90 group-hover:blur-2xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="relative flex h-full w-full min-h-[190px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-white via-sky-50/55 to-blue-50/80 p-3.5 text-left shadow-[0_14px_38px_-14px_rgba(14,165,233,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 sm:rounded-[28px] sm:p-5 lg:min-h-0 lg:p-6 xl:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-sky-400/20 to-indigo-400/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                {/* Header */}
                <div className="relative flex shrink-0 items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-blue-500/30 sm:h-10 sm:w-10 sm:rounded-2xl">
                      <HiOutlineFolderOpen
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="hidden rounded-full border border-sky-200/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-sky-700 sm:inline-flex">
                      5 Works
                    </span>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-400 group-hover:bg-blue-600 group-hover:text-white sm:h-9 sm:w-9">
                    <HiArrowUpRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Preview: 2x2 Compact Flagship Project Cards */}
                <div className="relative my-2 flex min-h-0 flex-1 items-center">
                  <div className="grid w-full grid-cols-2 gap-1.5 sm:gap-2.5">
                    {projectPreviews.map(
                      ({ name, tag, Icon, badgeGradient, tagColor }) => (
                        <div
                          key={name}
                          className="flex items-center gap-1.5 rounded-xl border border-white/95 bg-white/85 px-2 py-2 shadow-[0_6px_16px_-8px_rgba(37,99,235,0.2)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 sm:gap-2.5 sm:rounded-2xl sm:px-3 sm:py-2.5"
                        >
                          <span
                            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${badgeGradient} text-white shadow-xs sm:h-8 sm:w-8 sm:rounded-xl`}
                          >
                            <Icon
                              className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                              aria-hidden="true"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[10px] font-extrabold text-slate-800 sm:text-xs">
                              {name}
                            </p>
                            <p
                              className={`hidden truncate text-[10px] font-semibold sm:block ${tagColor}`}
                            >
                              {tag}
                            </p>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Footer Title */}
                <div className="relative shrink-0">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl xl:text-2xl">
                    Projects
                  </h2>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Microservices, Go, Agentic AI &amp; Big Data
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Home;
