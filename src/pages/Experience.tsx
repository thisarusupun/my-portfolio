import { useTheme } from "../context/useTheme";

interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  summary: string;
}

function Experience() {
  const { theme } = useTheme();

  const surface = theme
    ? "bg-gradient-to-b from-gray-900 to-black text-white"
    : "bg-slate-50 text-slate-900";

  const card = theme
    ? "bg-gray-800/60 border-gray-700"
    : "bg-white border-slate-200 shadow-sm";

  const experiences: ExperienceItem[] = [
    {
      role: "Full-Stack Developer Trainee",
      org: "Trainee Program (Reading)",
      period: "Present",
      summary:
        "Building modern web applications with React, Node.js, and cloud tooling while sharpening engineering fundamentals.",
    },
    {
      role: "Bachelor of Science in Civil Engineering (Hons)",
      org: "University of Moratuwa",
      period: "2019 – 2023",
      summary:
        "Strong analytical foundation, teamwork on complex projects, and a problem-solving mindset carried into software development.",
    },
  ];

  return (
    <div
      className={`${surface} w-full min-h-screen pt-[60px] pb-10 px-4 sm:px-12 md:px-24`}
    >
      <div className="max-w-screen-lg mx-auto w-full">
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">Experience</h1>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl">
            Roles, training, and milestones on my path as a developer.
          </p>
        </header>

        <ul className="space-y-6">
          {experiences.map((item) => (
            <li
              key={`${item.role}-${item.period}`}
              className={`rounded-2xl border p-6 sm:p-8 ${card}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-semibold">{item.role}</h2>
                <span
                  className={`text-sm font-medium shrink-0 ${
                    theme ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {item.period}
                </span>
              </div>
              <p
                className={`mt-1 font-medium ${
                  theme ? "text-indigo-300" : "text-indigo-600"
                }`}
              >
                {item.org}
              </p>
              <p
                className={`mt-4 leading-relaxed ${
                  theme ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {item.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Experience;