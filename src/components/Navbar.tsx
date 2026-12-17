import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { MdDarkMode, MdOutlineLightMode } from "react-icons/md";
import { Link, NavLink, useNavigate } from "react-router-dom";
import type { NavLinkRenderProps } from "react-router";
import Logo from "../assets/pandacoding.png";
import { useTheme } from "../context/useTheme";

function Navbar() {
  const [nav, setNav] = useState(false);
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const surface = theme
    ? "bg-gradient-to-b from-gray-900 to-black text-gray-400"
    : "bg-white/90 text-slate-800 border-b border-slate-200 backdrop-blur-md shadow-sm";

  const links = [
    { id: 1, to: "/", label: "home" },
    { id: 2, to: "/about", label: "about" },
    { id: 3, to: "/experience", label: "experience" },
    { id: 4, to: "/skills", label: "skills" },
    { id: 5, to: "/projects", label: "projects" },
    { id: 6, to: "/contacts", label: "contacts" },
  ] as const;

  const linkClass = ({ isActive }: NavLinkRenderProps) =>
    `px-4 cursor-pointer capitalize font-medium transition duration-200 ${
      isActive
        ? theme
          ? "text-white"
          : "text-indigo-600"
        : theme
          ? "hover:text-white hover:scale-105"
          : "hover:text-indigo-600"
    }`;

  const closeMobile = () => setNav(false);

  return (
    <div
      className={`fixed z-50 w-full h-[50px] flex justify-between items-center px-4 ${surface}`}
    >
      <button
        type="button"
        onClick={() => navigate("/")}
        className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        aria-label="Go to home"
      >
        <img src={Logo} alt="Logo" className="w-[35px] rounded-full" />
      </button>

      <div className="flex justify-end items-center">
        <ul className="hidden md:flex items-center">
          {links.map(({ id, to, label }) => (
            <li key={id}>
              <NavLink to={to} className={linkClass} end={to === "/"}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div
          onClick={() => setNav(!nav)}
          className="md:hidden z-10 cursor-pointer pr-4"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setNav(!nav)}
          aria-label="Toggle menu"
        >
          {!nav ? <FaBars /> : <FaTimes />}
        </div>

        {nav && (
          <ul
            className={`flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen ${
              theme
                ? "bg-gradient-to-b from-black to-gray-500"
                : "bg-slate-50"
            }`}
          >
            {links.map(({ id, to, label }) => (
              <li key={id} className="px-4 cursor-pointer py-6 text-4xl">
                <Link onClick={closeMobile} to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className="hover:scale-110 duration-200 ml-1"
          onClick={() => setTheme(!theme)}
          aria-label="Toggle theme"
        >
          {theme ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
        </button>
      </div>
    </div>
  );
}

export default Navbar;