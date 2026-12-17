import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  HiArrowLeft,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineCodeBracket,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
} from "react-icons/hi2";
import {
  SiApachekafka,
  SiFastapi,
  SiGitlab,
  SiGo,
  SiGraphql,
  SiKubernetes,
  SiNewrelic,
  SiOpentelemetry,
  SiPostgresql,
  SiPython,
  SiRedis,
  SiRedux,
  SiRust,
  SiSnyk,
  SiTerraform,
  SiVite,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import CSS from "../assets/skills/css.png";
import Docker from "../assets/skills/docker.png";
import ExpressJS from "../assets/skills/expressjs.png";
import GitHub from "../assets/skills/github.png";
import HTML from "../assets/skills/html.png";
import Java from "../assets/skills/java.png";
import JavaScript from "../assets/skills/javascript.png";
import Mongo from "../assets/skills/mongo.png";
import MySQL from "../assets/skills/mysql.png";
import NestJS from "../assets/skills/nestjs.png";
import NextJS from "../assets/skills/nextjs.png";
import NodeJS from "../assets/skills/nodejs.png";
import ReactJS from "../assets/skills/react.png";
import SpringBoot from "../assets/skills/springboot.png";
import Tailwind from "../assets/skills/tailwind.png";
import TypeScript from "../assets/skills/typescript.png";

interface SkillEntry {
  name: string;
  src?: string;
  Icon?: IconType;
  iconColor?: string;
}

interface SkillCategoryTile {
  id: string;
  title: string;
  subtitle: string;
  HeaderIcon: IconType;
  auraGradient: string;
  surfaceGradient: string;
  cardShadow: string;
  iconBadgeGradient: string;
  iconBadgeShadow: string;
  pillClasses: string;
  gridCols: string;
  skills: SkillEntry[];
}

const skillTiles: SkillCategoryTile[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & query languages",
    HeaderIcon: HiOutlineCodeBracket,
    auraGradient: "from-violet-500/30 via-indigo-400/20 to-fuchsia-400/30",
    surfaceGradient: "from-white via-violet-50/50 to-indigo-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(99,102,241,0.25)]",
    iconBadgeGradient: "from-violet-500 to-indigo-600",
    iconBadgeShadow: "shadow-indigo-500/30",
    pillClasses: "border-violet-200/80 bg-white/85 text-violet-700",
    gridCols: "grid-cols-3 sm:grid-cols-4",
    skills: [
      { name: "Java", src: Java },
      { name: "JavaScript", src: JavaScript },
      { name: "TypeScript", src: TypeScript },
      { name: "Python", Icon: SiPython, iconColor: "text-[#3776AB]" },
      { name: "Go", Icon: SiGo, iconColor: "text-[#00ADD8]" },
      { name: "Rust", Icon: SiRust, iconColor: "text-slate-900" },
      { name: "SQL", Icon: TbSql, iconColor: "text-indigo-600" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Web",
    subtitle: "Backend microservices, APIs & modern UI",
    HeaderIcon: HiOutlineGlobeAlt,
    auraGradient: "from-sky-400/30 via-blue-500/20 to-indigo-400/30",
    surfaceGradient: "from-white via-sky-50/50 to-blue-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(14,165,233,0.25)]",
    iconBadgeGradient: "from-sky-500 to-blue-600",
    iconBadgeShadow: "shadow-blue-500/30",
    pillClasses: "border-sky-200/80 bg-white/85 text-sky-700",
    gridCols: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-5",
    skills: [
      { name: "Spring Boot", src: SpringBoot },
      { name: "React JS", src: ReactJS },
      { name: "Next JS", src: NextJS },
      { name: "FastAPI", Icon: SiFastapi, iconColor: "text-[#009688]" },
      { name: "Kafka", Icon: SiApachekafka, iconColor: "text-slate-800" },
      { name: "Node JS", src: NodeJS },
      { name: "Nest JS", src: NestJS },
      { name: "Express JS", src: ExpressJS },
      { name: "Redux", Icon: SiRedux, iconColor: "text-[#764ABC]" },
      { name: "GraphQL", Icon: SiGraphql, iconColor: "text-[#E10098]" },
      { name: "Tailwind", src: Tailwind },
      { name: "Vite", Icon: SiVite, iconColor: "text-[#646CFF]" },
      { name: "HTML", src: HTML },
      { name: "CSS", src: CSS },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational, NoSQL & in-memory data stores",
    HeaderIcon: HiOutlineCircleStack,
    auraGradient: "from-emerald-400/30 via-teal-400/20 to-cyan-400/30",
    surfaceGradient: "from-white via-emerald-50/50 to-teal-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(16,185,129,0.25)]",
    iconBadgeGradient: "from-emerald-500 to-teal-600",
    iconBadgeShadow: "shadow-emerald-500/30",
    pillClasses: "border-emerald-200/80 bg-white/85 text-emerald-700",
    gridCols: "grid-cols-3 sm:grid-cols-5 md:grid-cols-3 lg:grid-cols-5",
    skills: [
      { name: "MySQL", src: MySQL },
      { name: "PostgreSQL", Icon: SiPostgresql, iconColor: "text-[#336791]" },
      { name: "MongoDB", src: Mongo },
      { name: "Redis", Icon: SiRedis, iconColor: "text-[#DC382D]" },
      {
        name: "DynamoDB",
        Icon: HiOutlineCircleStack,
        iconColor: "text-[#4053D6]",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    subtitle: "Containers, AWS, CI/CD & observability",
    HeaderIcon: HiOutlineCloud,
    auraGradient: "from-amber-400/30 via-orange-400/20 to-rose-400/30",
    surfaceGradient: "from-white via-amber-50/50 to-orange-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(245,158,11,0.25)]",
    iconBadgeGradient: "from-amber-500 to-orange-500",
    iconBadgeShadow: "shadow-orange-500/30",
    pillClasses: "border-amber-200/80 bg-white/85 text-amber-700",
    gridCols: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-5",
    skills: [
      { name: "AWS", Icon: FaAws, iconColor: "text-[#FF9900]" },
      { name: "Docker", src: Docker },
      { name: "Kubernetes", Icon: SiKubernetes, iconColor: "text-[#326CE5]" },
      { name: "Terraform", Icon: SiTerraform, iconColor: "text-[#7B42BC]" },
      { name: "GitLab CI", Icon: SiGitlab, iconColor: "text-[#FC6D26]" },
      { name: "GitHub", src: GitHub },
      {
        name: "OpenTelemetry",
        Icon: SiOpentelemetry,
        iconColor: "text-[#425CC7]",
      },
      { name: "New Relic", Icon: SiNewrelic, iconColor: "text-[#008C99]" },
      { name: "Snyk", Icon: SiSnyk, iconColor: "text-[#4C4A73]" },
    ],
  },
];

function Skills() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900">
      {/* Subtle ambient background washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-16 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        {/* Top Action Row */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            <HiArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Home
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-700 shadow-sm backdrop-blur-md">
            <HiOutlineSparkles className="h-4 w-4" aria-hidden="true" />
            Tech Stack
          </span>
        </div>

        {/* Header */}
        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Skills
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 sm:text-lg">
            Technologies, frameworks, databases, and cloud tools I build with.
          </p>
        </header>

        {/* 4 Category Tiles */}
        <section
          aria-label="Skills by category"
          className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:gap-8"
        >
          {skillTiles.map(
            ({
              id,
              title,
              subtitle,
              HeaderIcon,
              auraGradient,
              surfaceGradient,
              cardShadow,
              iconBadgeGradient,
              iconBadgeShadow,
              pillClasses,
              gridCols,
              skills,
            }) => (
              <div key={id} className="group relative flex min-w-0">
                {/* Gradient Shadow Aura */}
                <div
                  className={`pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br ${auraGradient} opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-85 group-hover:blur-2xl`}
                  aria-hidden="true"
                />

                <article
                  className={`relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-white/95 bg-gradient-to-br ${surfaceGradient} p-6 ${cardShadow} backdrop-blur-xl sm:p-7 lg:p-8`}
                >
                  {/* Tile Header */}
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${iconBadgeGradient} text-white shadow-md ${iconBadgeShadow}`}
                      >
                        <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                          {title}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                          {subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${pillClasses}`}
                    >
                      {skills.length}
                    </span>
                  </div>

                  {/* Skill Icons Grid */}
                  <div className={`grid gap-3 ${gridCols}`}>
                    {skills.map(({ name, src, Icon, iconColor }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/95 bg-white/85 px-2.5 py-3.5 text-center shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.18)]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center sm:h-11 sm:w-11">
                          {src ? (
                            <img
                              src={src}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          ) : Icon ? (
                            <Icon
                              className={`h-8 w-8 sm:h-9 sm:w-9 ${iconColor ?? "text-slate-700"}`}
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                        <span className="w-full truncate text-[11px] font-bold tracking-tight text-slate-700 sm:text-xs">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            ),
          )}
        </section>
      </div>
    </main>
  );
}

export default Skills;
