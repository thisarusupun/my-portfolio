import type { IconType } from "react-icons";
import {
  HiArrowLeft,
  HiOutlineBolt,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineFolderOpen,
  HiOutlineMapPin,
  HiOutlineShoppingBag,
  HiOutlineTicket,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  Icon: IconType;
  auraGradient: string;
  surfaceGradient: string;
  cardShadow: string;
  iconBadgeGradient: string;
  iconBadgeShadow: string;
  pillClasses: string;
  dotColor: string;
  tagClasses: string;
  spanClasses?: string;
  highlights: string[];
  stack: string[];
}

const projects: ProjectItem[] = [
  {
    id: "scalable-ecommerce",
    title: "Scalable E-Commerce Platform",
    category: "Microservices & MFE",
    Icon: HiOutlineShoppingBag,
    auraGradient: "from-sky-400/30 via-blue-500/20 to-indigo-400/30",
    surfaceGradient: "from-white via-sky-50/50 to-blue-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(14,165,233,0.25)]",
    iconBadgeGradient: "from-sky-500 to-blue-600",
    iconBadgeShadow: "shadow-blue-500/30",
    pillClasses: "border-sky-200/80 bg-white/85 text-sky-700",
    dotColor: "bg-sky-500",
    tagClasses: "border-sky-200/80 bg-white/85 text-sky-800",
    highlights: [
      "Developed scalable Spring Boot microservices with REST APIs, JWT security, Eureka service discovery, and Zipkin distributed tracing.",
      "Built a React.js micro-frontend using Vite Module Federation, Tailwind CSS, and Redux.",
      "Implemented Kafka asynchronous messaging and WebSocket real-time communication across services.",
      "Containerized with Docker, deployed on AWS EC2 & S3, and automated CI/CD via GitHub Actions.",
    ],
    stack: [
      "Spring Boot",
      "React.js",
      "Module Federation",
      "Kafka",
      "WebSocket",
      "JWT",
      "Zipkin",
      "Docker",
      "AWS EC2 & S3",
      "GitHub Actions",
    ],
  },
  {
    id: "ride-streaming",
    title: "Real-Time Ride Streaming Platform",
    category: "Event-Driven Architecture",
    Icon: HiOutlineMapPin,
    auraGradient: "from-emerald-400/30 via-teal-400/20 to-cyan-400/30",
    surfaceGradient: "from-white via-emerald-50/50 to-teal-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(16,185,129,0.25)]",
    iconBadgeGradient: "from-emerald-500 to-teal-600",
    iconBadgeShadow: "shadow-emerald-500/30",
    pillClasses: "border-emerald-200/80 bg-white/85 text-emerald-700",
    dotColor: "bg-emerald-500",
    tagClasses: "border-emerald-200/80 bg-white/85 text-emerald-800",
    highlights: [
      "Architected an Uber-like ride-hailing backend using Spring Boot microservices with fully event-driven design.",
      "Streamed real-time location updates, ride matching, and status propagation across loosely coupled services via Kafka topics.",
      "Enabled live driver-passenger communication and ride tracking over WebSocket connections.",
      "Applied the CQRS pattern to separate read and write workloads under high concurrency.",
    ],
    stack: [
      "Spring Boot",
      "Kafka",
      "WebSocket",
      "CQRS",
      "Event-Driven",
      "Microservices",
    ],
  },
  {
    id: "booking-system",
    title: "Real-Time Booking System",
    category: "High-Concurrency Backend",
    Icon: HiOutlineTicket,
    auraGradient: "from-amber-400/30 via-orange-400/20 to-rose-400/30",
    surfaceGradient: "from-white via-amber-50/50 to-orange-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(245,158,11,0.25)]",
    iconBadgeGradient: "from-amber-500 to-orange-500",
    iconBadgeShadow: "shadow-orange-500/30",
    pillClasses: "border-amber-200/80 bg-white/85 text-amber-700",
    dotColor: "bg-amber-500",
    tagClasses: "border-amber-200/80 bg-white/85 text-amber-800",
    highlights: [
      "Built a high-performance movie seat booking backend in Golang leveraging goroutines and channels for concurrent reservations.",
      "Implemented mutex-based locking and optimistic concurrency control to eliminate double-booking under heavy load.",
      "Broadcasted real-time seat availability updates to connected clients using WebSocket.",
      "Designed RESTful APIs focused on low latency and high throughput.",
    ],
    stack: [
      "Golang",
      "Goroutines & Channels",
      "Mutex Locking",
      "WebSocket",
      "REST API",
      "Optimistic Locking",
    ],
  },
  {
    id: "codebase-ai-assistant",
    title: "AI Assistant for Codebase Q&A",
    category: "Agentic AI & RAG",
    Icon: HiOutlineCpuChip,
    auraGradient: "from-fuchsia-400/30 via-purple-400/20 to-violet-400/30",
    surfaceGradient: "from-white via-fuchsia-50/50 to-violet-50/80",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(168,85,247,0.25)]",
    iconBadgeGradient: "from-fuchsia-500 to-violet-600",
    iconBadgeShadow: "shadow-violet-500/30",
    pillClasses: "border-fuchsia-200/80 bg-white/85 text-fuchsia-700",
    dotColor: "bg-fuchsia-500",
    tagClasses: "border-fuchsia-200/80 bg-white/85 text-fuchsia-800",
    highlights: [
      "Built a RAG-powered assistant answering questions about codebases and documentation in natural language.",
      "Integrated Model Context Protocol (MCP) for secure tool invocation including log retrieval and repository search.",
      "Indexed embedded code and docs in a vector database for semantic context retrieval before LLM generation.",
      "Developed the FastAPI backend and refined prompts and retrieval logic to improve response precision.",
    ],
    stack: ["RAG", "MCP", "FastAPI", "LangChain", "Vector DB", "LLMs"],
  },
  {
    id: "research-recommendation-pipeline",
    title: "Research Recommendation Engine on Distributed Big Data Pipeline",
    category: "Distributed Big Data",
    Icon: HiOutlineCircleStack,
    auraGradient: "from-indigo-400/30 via-blue-400/20 to-cyan-400/30",
    surfaceGradient: "from-white via-indigo-50/50 to-cyan-50/75",
    cardShadow: "shadow-[0_14px_38px_-14px_rgba(79,70,229,0.24)]",
    iconBadgeGradient: "from-indigo-500 to-cyan-600",
    iconBadgeShadow: "shadow-indigo-500/30",
    pillClasses: "border-indigo-200/80 bg-white/85 text-indigo-700",
    dotColor: "bg-indigo-500",
    tagClasses: "border-indigo-200/80 bg-white/85 text-indigo-800",
    spanClasses: "md:col-span-2",
    highlights: [
      "Built a distributed Apache Spark pipeline processing large-scale academic publication and citation datasets.",
      "Trained a paper and collaborator recommendation model using Spark MLlib on citation patterns and topic similarity.",
      "Indexed publication data in Apache Solr for fast full-text search and faceted filtering, and modeled citation/co-authorship graphs in GraphDB.",
      "Evaluated precision, recall, and F1 metrics and benchmarked search latency against a baseline SQL implementation.",
    ],
    stack: [
      "Apache Spark",
      "Spark MLlib",
      "Apache Solr",
      "GraphDB",
      "Distributed Pipelines",
      "Full-Text Search",
    ],
  },
];

function Projects() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f5f7fc] text-slate-900">
      {/* Subtle ambient background washes */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-16 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-fuchsia-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        {/* Top Action Row */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <HiArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Home
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-700 shadow-sm backdrop-blur-md">
            <HiOutlineFolderOpen className="h-4 w-4" aria-hidden="true" />
            {projects.length} Featured Projects
          </span>
        </div>

        {/* Header */}
        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Projects
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 sm:text-lg">
            Distributed systems, real-time backends, agentic AI workflows, and
            big data engineering projects.
          </p>
        </header>

        {/* Project Tiles */}
        <section
          aria-label="Featured projects"
          className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:gap-8"
        >
          {projects.map(
            ({
              id,
              title,
              category,
              Icon,
              auraGradient,
              surfaceGradient,
              cardShadow,
              iconBadgeGradient,
              iconBadgeShadow,
              pillClasses,
              dotColor,
              tagClasses,
              spanClasses,
              highlights,
              stack,
            }) => (
              <div
                key={id}
                className={`group relative flex min-w-0 ${spanClasses ?? ""}`}
              >
                {/* Gradient Shadow Aura */}
                <div
                  className={`pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br ${auraGradient} opacity-55 blur-xl transition-all duration-500 group-hover:-inset-1.5 group-hover:opacity-85 group-hover:blur-2xl`}
                  aria-hidden="true"
                />

                <article
                  className={`relative flex w-full min-w-0 flex-col justify-start overflow-hidden rounded-[28px] border border-white/95 bg-gradient-to-br ${surfaceGradient} p-6 ${cardShadow} backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1 sm:p-7 lg:p-8`}
                >
                  {/* Tile Header */}
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${iconBadgeGradient} text-white shadow-md ${iconBadgeShadow}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${pillClasses}`}
                        >
                          <HiOutlineBolt
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          {category}
                        </span>
                        <h2 className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl lg:text-2xl">
                          {title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  {/* Key Highlights (top/ceiling aligned) */}
                  <div className="space-y-2.5">
                    {highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                          aria-hidden="true"
                        />
                        <p>{point}</p>
                      </div>
                    ))}
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-tight shadow-xs backdrop-blur-md ${tagClasses}`}
                      >
                        {tech}
                      </span>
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

export default Projects;
