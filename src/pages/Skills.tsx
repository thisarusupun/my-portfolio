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
import typescript from "../assets/skills/typescript.png";
import { useTheme } from "../context/useTheme";

interface TechItem {
  src: string;
  title: string;
  style: string;
}

function Skills() {
  const { theme } = useTheme();

  const techs: TechItem[] = [
    {
      src: Java,
      title: "Java",
      style: "shadow-red-500",
    },
    {
      src: JavaScript,
      title: "JavaScript",
      style: "shadow-yellow-500",
    },
    {
      src: typescript,
      title: "TypeScript",
      style: "shadow-blue-500",
    },
    {
      src: ReactJS,
      title: "React JS",
      style: "shadow-sky-600",
    },
    {
      src: NextJS,
      title: "Next JS",
      style: "shadow-gray-600",
    },
    {
      src: ExpressJS,
      title: "Express JS",
      style: "shadow-zinc-600",
    },
    {
      src: NodeJS,
      title: "Node JS",
      style: "shadow-lime-500",
    },
    {
      src: NestJS,
      title: "Nest JS",
      style: "shadow-red-500",
    },
    {
      src: SpringBoot,
      title: "Spring Boot",
      style: "shadow-green-500",
    },
    {
      src: HTML,
      title: "HTML",
      style: "shadow-orange-500",
    },
    {
      src: CSS,
      title: "CSS",
      style: "shadow-blue-500",
    },
    {
      src: Tailwind,
      title: "Tailwind CSS",
      style: "shadow-indigo-500",
    },
    {
      src: MySQL,
      title: "MySQL",
      style: "shadow-blue-500",
    },
    {
      src: Mongo,
      title: "Mongo DB",
      style: "shadow-green-500",
    },
    {
      src: GitHub,
      title: "Github",
      style: "shadow-gray-400",
    },
    {
      src: Docker,
      title: "Docker",
      style: "shadow-sky-400",
    },
  ];

  return (
    <div
      className={`${
        theme
          ? "bg-gradient-to-b from-gray-900 to-black text-white"
          : "bg-slate-50 text-slate-900"
      }
            w-full h-auto sm:min-h-screen sm:h-auto pt-[60px] pb-[10px] px-[10px] sm:px-[50px] md:px-[100px]`}
    >
      <div className="max-w-screen-lg mx-auto flex flex-col justify-center w-full h-full">
        <div>
          <p className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline">
            Skills
          </p>
          <p className="text-2xl pt-6">
            These are the technologies I work with
          </p>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center py-8 px-12 sm:px-0">
          {techs.map((tech) => (
            <div
              key={tech.title}
              className={`shadow-md hover:scale-110 duration-500 py-2 rounded-lg ${tech.style}`}
            >
              <img src={tech.src} alt="" className="w-20 h-20 mx-auto" />
              <p className="mt-4">{tech.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;