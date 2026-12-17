import { useNavigate } from "react-router-dom";
import Logo from "../assets/pandacoding.png";
import {
  HiOutlineUser,
  HiOutlineBriefcase,
  HiOutlineSparkles,
  HiOutlineFolderOpen,
} from "react-icons/hi2";

const tiles = [
  {
    title: "About me",
    path: "/about",
    description: "Background, education, and what drives me.",
    Icon: HiOutlineUser,
    accent: "from-indigo-500/10 to-violet-500/20",
    ring: "ring-indigo-500/20",
    label: "text-indigo-600",
  },
  {
    title: "Experience",
    path: "/experience",
    description: "Training, roles, and career milestones.",
    Icon: HiOutlineBriefcase,
    accent: "from-emerald-500/10 to-teal-500/20",
    ring: "ring-emerald-500/20",
    label: "text-emerald-600",
  },
  {
    title: "Skills",
    path: "/skills",
    description: "Technologies and tools I work with.",
    Icon: HiOutlineSparkles,
    accent: "from-amber-500/10 to-orange-500/15",
    ring: "ring-amber-500/25",
    label: "text-amber-700",
  },
  {
    title: "Projects",
    path: "/projects",
    description: "Apps and experiments I have shipped.",
    Icon: HiOutlineFolderOpen,
    accent: "from-sky-500/10 to-blue-500/20",
    ring: "ring-sky-500/20",
    label: "text-sky-600",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <main className="min-h-[100dvh] w-full bg-[#f4f6fb] text-slate-900">
      <div className="flex min-h-[100dvh] flex-col p-3 sm:p-4 md:p-5 lg:p-6">
        <div className="mx-auto mb-3 flex w-full max-w-[1600px] shrink-0 items-center gap-3 px-1 sm:mb-4 md:hidden">
          <img
            src={Logo}
            alt=""
            className="h-9 w-9 rounded-full ring-2 ring-white shadow-md"
          />
          <span className="text-sm font-semibold tracking-wide text-slate-700">
            Thisaru Supun
          </span>
        </div>

        <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 grid-rows-4 gap-3 sm:grid-cols-2 sm:grid-rows-2 sm:gap-4 md:gap-5">
          {tiles.map(({ title, path, description, Icon, accent, ring, label }) => (
            <button
              key={path}
              type="button"
              onClick={() => navigate(path)}
              className={`group relative flex min-h-[140px] flex-col justify-between overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br ${accent} p-6 text-left shadow-[0_8px_30px_rgb(15,23,42,0.06)] ring-1 ${ring} transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgb(15,23,42,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:min-h-0 sm:p-8 md:p-10`}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/40 blur-2xl transition group-hover:scale-110"
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span
                  className={`inline-flex rounded-xl bg-white/80 p-3 shadow-sm ${label}`}
                >
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />
                </span>
                <span className="text-sm font-medium text-slate-400 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  Open →
                </span>
              </div>
              <div className="relative mt-6 sm:mt-8">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  {title}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                  {description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Home;