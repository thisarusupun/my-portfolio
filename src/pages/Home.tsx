import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  HiArrowUpRight,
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
import PandaAvatar from "../assets/pandacoding.png";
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
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(239,68,68,0.38)]",
    accentText: "text-rose-700",
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    category: "Microservices",
    src: SpringBoot,
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(34,197,94,0.38)]",
    accentText: "text-emerald-700",
  },
  {
    id: "react",
    name: "React JS",
    category: "Frontend",
    src: ReactJS,
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(14,165,233,0.38)]",
    accentText: "text-sky-700",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "NoSQL DB",
    src: Mongo,
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(16,185,129,0.38)]",
    accentText: "text-emerald-700",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Relational DB",
    src: MySQL,
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(37,99,235,0.38)]",
    accentText: "text-blue-700",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Containers",
    src: Docker,
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(2,132,199,0.38)]",
    accentText: "text-sky-700",
  },
  {
    id: "aws",
    name: "AWS",
    category: "Cloud & DevOps",
    iconKey: "aws",
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(249,115,22,0.4)]",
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
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(0,127,163,0.42)]",
    accentText: "text-teal-700",
  },
  {
    id: "beefam",
    company: "BeeFam",
    role: "Software Engineer",
    monogram: "BF",
    logoGradient: "from-amber-400 via-orange-400 to-yellow-500",
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(245,158,11,0.42)]",
    accentText: "text-amber-700",
  },
  {
    id: "high-techx",
    company: "High TechX",
    role: "Associate Software Engineer",
    monogram: "HTX",
    logoGradient: "from-blue-600 via-indigo-500 to-cyan-500",
    activeShadow: "shadow-[0_20px_40px_-10px_rgba(59,130,246,0.42)]",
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
    tag: "Go · Concurrency",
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
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900 md:h-[100dvh] md:overflow-hidden">
      {/* Subtle ambient background color washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1440px] flex-col p-5 sm:p-6 md:h-full md:min-h-0 md:p-7 lg:p-9 xl:p-11">
        <div className="grid min-h-0 w-full flex-1 grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-2 md:gap-7 lg:gap-8">
          {/* TILE 1: ABOUT ME */}
          <div className="group relative flex min-h-0 min-w-0">
            {/* Gradient Shadow Aura */}
            <div
              className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-violet-500/35 via-indigo-400/25 to-fuchsia-400/35 opacity-60 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-95 group-hover:blur-2xl"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => navigate("/about")}
              className="relative flex h-full w-full min-h-0 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-white/90 bg-gradient-to-br from-white via-violet-50/55 to-indigo-50/80 p-6 text-left shadow-[0_14px_38px_-14px_rgba(99,102,241,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 sm:p-7 lg:p-8"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-violet-400/20 to-fuchsia-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="relative flex shrink-0 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md shadow-indigo-500/30">
                    <HiOutlineUser className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-violet-200/80 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-violet-700">
                    Profile
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Preview: Panda Avatar + Identity */}
              <div className="relative my-3 flex min-h-0 flex-1 items-center">
                <div className="flex w-full items-center gap-4 rounded-2xl border border-white/90 bg-white/75 p-4 shadow-[0_8px_24px_-8px_rgba(99,102,241,0.18)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.01] sm:gap-5 lg:p-5">
                  <div className="relative shrink-0">
                    <div className="rounded-full bg-gradient-to-tr from-violet-500 via-indigo-500 to-fuchsia-400 p-[3px] shadow-lg shadow-indigo-500/25">
                      <img
                        src={PandaAvatar}
                        alt="Thisaru Supun"
                        className="h-16 w-16 rounded-full bg-white object-cover lg:h-20 lg:w-20"
                      />
                    </div>
                    <span
                      className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 shadow-sm"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-bold text-slate-900 lg:text-lg">
                      Thisaru Supun
                    </p>
                    <p className="text-xs font-semibold text-indigo-600 lg:text-sm">
                      Software Engineer @ Pearson
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 lg:text-sm">
                      Microservices, React micro-frontends, AWS &amp; Agentic AI
                      · MSc CS @ UoM.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Title */}
              <div className="relative shrink-0">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-[26px]">
                  About me
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Background, education &amp; resume
                </p>
              </div>
            </button>
          </div>

          {/* TILE 2: EXPERIENCE */}
          <div className="group relative flex min-h-0 min-w-0">
            {/* Gradient Shadow Aura */}
            <div
              className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-emerald-400/35 via-teal-400/25 to-cyan-400/35 opacity-60 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-95 group-hover:blur-2xl"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => navigate("/experience")}
              className="relative flex h-full w-full min-h-0 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-white/90 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/80 p-6 text-left shadow-[0_14px_38px_-14px_rgba(16,185,129,0.26)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 sm:p-7 lg:p-8"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="relative flex shrink-0 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30">
                    <HiOutlineBriefcase
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-700">
                    Career Journey
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-400 group-hover:bg-emerald-600 group-hover:text-white">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Preview: 3 Larger Square Company Cards Smoothly Circling Every 4s */}
              <div className="relative my-2 flex min-h-[172px] flex-1 flex-col items-center justify-center md:min-h-0">
                <div className="relative flex w-full flex-1 items-center justify-center">
                  {/* Subtle orbital track */}
                  <div
                    className="pointer-events-none absolute h-20 w-[240px] rounded-full border border-dashed border-emerald-300/70 bg-emerald-100/20 sm:h-24 sm:w-[340px] xl:w-[390px]"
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
                        className={`orbit-card orbit-slot-${slot} flex h-[122px] w-[122px] flex-col items-center justify-center rounded-2xl border-2 bg-white/95 px-2.5 py-2.5 backdrop-blur-md sm:h-[136px] sm:w-[136px] sm:rounded-3xl sm:px-3 xl:h-[152px] xl:w-[152px] xl:px-3.5 ${
                          isCenter
                            ? `border-white ${item.activeShadow} ring-2 ring-emerald-400/40`
                            : "border-white/85 shadow-md"
                        }`}
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.logoGradient} text-white shadow-md sm:h-14 sm:w-14 xl:h-16 xl:w-16`}
                        >
                          <span className="text-lg font-black tracking-tight sm:text-xl xl:text-2xl">
                            {item.monogram}
                          </span>
                        </div>
                        <p className="mt-1.5 w-full truncate text-center text-xs font-extrabold text-slate-900 sm:text-[13px] xl:text-sm">
                          {item.company}
                        </p>
                        <p
                          className={`mt-0.5 line-clamp-2 w-full text-center text-[10px] font-semibold leading-tight xl:text-[11px] ${item.accentText}`}
                        >
                          {item.role}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Position indicator dots */}
                <div
                  className="mt-1 flex shrink-0 items-center gap-1.5"
                  aria-hidden="true"
                >
                  {companyCards.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx === orbitStep
                          ? "w-5 bg-emerald-500"
                          : "w-1.5 bg-emerald-300/70"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Footer Title */}
              <div className="relative shrink-0">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-[26px]">
                  Experience
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Pearson, High TechX Solutions &amp; BeeFam
                </p>
              </div>
            </button>
          </div>

          {/* TILE 3: SKILLS */}
          <div className="group relative flex min-h-0 min-w-0">
            {/* Gradient Shadow Aura */}
            <div
              className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-amber-400/35 via-orange-400/25 to-rose-400/35 opacity-60 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-95 group-hover:blur-2xl"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => navigate("/skills")}
              className="relative flex h-full w-full min-h-0 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-white/90 bg-gradient-to-br from-white via-amber-50/55 to-orange-50/80 p-6 text-left shadow-[0_14px_38px_-14px_rgba(245,158,11,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 sm:p-7 lg:p-8"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-400/20 to-rose-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="relative flex shrink-0 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/30">
                    <HiOutlineSparkles
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="rounded-full border border-amber-200/80 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-amber-700">
                    Full-Stack · Cloud · AI
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-amber-400 group-hover:bg-orange-500 group-hover:text-white">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Preview: 7-Tech Smooth Circular Switching Carousel */}
              <div className="relative my-2 flex min-h-[172px] flex-1 flex-col items-center justify-center md:min-h-0">
                <div className="relative flex w-full flex-1 items-center justify-center">
                  {/* Subtle orbital track */}
                  <div
                    className="pointer-events-none absolute h-20 w-[240px] rounded-full border border-dashed border-amber-300/75 bg-amber-100/20 sm:h-24 sm:w-[340px] xl:w-[390px]"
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
                        className={`orbit-card orbit-slot-${slot} flex h-[122px] w-[122px] flex-col items-center justify-center rounded-2xl border-2 bg-white/95 px-2.5 py-2.5 backdrop-blur-md sm:h-[136px] sm:w-[136px] sm:rounded-3xl sm:px-3 xl:h-[152px] xl:w-[152px] xl:px-3.5 ${
                          isCenter
                            ? `border-white ${skill.activeShadow} ring-2 ring-amber-400/45`
                            : "border-white/85 shadow-md"
                        }`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50/90 p-2 shadow-inner sm:h-14 sm:w-14 xl:h-16 xl:w-16">
                          {skill.iconKey === "aws" ? (
                            <FaAws
                              className="h-9 w-9 text-[#FF9900] sm:h-10 sm:w-10 xl:h-11 xl:w-11"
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
                        <p className="mt-1.5 w-full truncate text-center text-xs font-extrabold text-slate-900 sm:text-[13px] xl:text-sm">
                          {skill.name}
                        </p>
                        <p
                          className={`mt-0.5 w-full truncate text-center text-[10px] font-semibold xl:text-[11px] ${skill.accentText}`}
                        >
                          {skill.category}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Position indicator dots */}
                <div
                  className="mt-1 flex shrink-0 items-center gap-1.5"
                  aria-hidden="true"
                >
                  {skillCards.map((skill, idx) => (
                    <span
                      key={skill.id}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx === skillStep
                          ? "w-5 bg-amber-500"
                          : "w-1.5 bg-amber-300/75"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Footer Title */}
              <div className="relative shrink-0">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-[26px]">
                  Skills
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Java, Spring Boot, React, MongoDB, MySQL, Docker &amp; AWS
                </p>
              </div>
            </button>
          </div>

          {/* TILE 4: PROJECTS */}
          <div className="group relative flex min-h-0 min-w-0">
            {/* Gradient Shadow Aura */}
            <div
              className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-sky-400/35 via-blue-500/25 to-indigo-500/35 opacity-60 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-95 group-hover:blur-2xl"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="relative flex h-full w-full min-h-0 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-white/90 bg-gradient-to-br from-white via-sky-50/55 to-blue-50/80 p-6 text-left shadow-[0_14px_38px_-14px_rgba(14,165,233,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 sm:p-7 lg:p-8"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-sky-400/20 to-indigo-400/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="relative flex shrink-0 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-blue-500/30">
                    <HiOutlineFolderOpen
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="rounded-full border border-sky-200/80 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700">
                    5 Featured Works
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/70 bg-white/80 text-slate-600 shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-400 group-hover:bg-blue-600 group-hover:text-white">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Preview: Mini Flagship Project Cards */}
              <div className="relative my-3 flex min-h-0 flex-1 items-center">
                <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4 lg:gap-3">
                  {projectPreviews.map(
                    ({ name, tag, Icon, badgeGradient, tagColor }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center justify-center rounded-2xl border border-white/95 bg-white/85 px-2.5 py-3.5 text-center shadow-[0_8px_20px_-8px_rgba(37,99,235,0.2)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5"
                      >
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${badgeGradient} text-white shadow-sm`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="mt-2 w-full truncate text-xs font-extrabold text-slate-800">
                          {name}
                        </p>
                        <p
                          className={`mt-0.5 w-full truncate text-[10px] font-semibold ${tagColor}`}
                        >
                          {tag}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Footer Title */}
              <div className="relative shrink-0">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-[26px]">
                  Projects
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Microservices, Golang, Agentic AI &amp; Big Data
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
