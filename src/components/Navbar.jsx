import React, { useState } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
import Logo from "../assets/logo.png";

const navItems = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["work", "Work"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <header className="fixed left-0 top-0 z-50 flex h-20 w-full items-center justify-between bg-[#0a192f] px-4 text-gray-300">
      <a
        href="#home"
        aria-label="Saša Potežica home"
        className="flex items-center"
      >
        <img src={Logo} alt="" className="w-20" />
      </a>

      <nav aria-label="Main navigation" className="hidden md:block">
        <ul className="flex items-center">
          {navItems.map(([target, label]) => (
            <li key={target} className="px-3">
              <a
                href={`#${target}`}
                className="cursor-pointer transition-colors hover:text-teal-400"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        onClick={handleClick}
        className="z-50 rounded p-2 text-2xl md:hidden"
        aria-label={nav ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={nav}
        aria-controls="mobile-navigation"
      >
        {nav ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
      </button>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${nav ? "fixed inset-x-0 bottom-0 top-20 z-40 flex flex-col items-center justify-center bg-[#0a192f]" : "hidden"} md:hidden`}
      >
        <ul className="flex flex-col items-center">
          {navItems.map(([target, label]) => (
            <li key={target} className="px-4 py-5 text-3xl">
              <a
                onClick={handleClick}
                href={`#${target}`}
                className="cursor-pointer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <aside aria-label="Social links" className="fixed left-0 top-[35%] hidden lg:flex">
        <ul>
          <li className="ml-[-100px] flex h-[60px] w-[160px] items-center justify-between bg-blue-600 px-4 transition-all duration-300 hover:ml-[-10px]">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-between items-center w-full text-gray-300"
              href="https://www.linkedin.com/in/sasa-potezica-539727298"
              aria-label="LinkedIn profile"
            >
              Linkedin <FaLinkedin size={30} />
            </a>
          </li>
          <li className="ml-[-100px] flex h-[60px] w-[160px] items-center justify-between bg-[#333333] px-4 transition-all duration-300 hover:ml-[-10px]">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-between items-center w-full text-gray-300"
              href="https://github.com/sasa-potezica"
              aria-label="GitHub profile"
            >
              Github <FaGithub size={30} />
            </a>
          </li>
          <li className="ml-[-100px] flex h-[60px] w-[160px] items-center justify-between bg-[#26A69A] px-4 transition-all duration-300 hover:ml-[-10px]">
            <a
              className="flex justify-between items-center w-full text-gray-300"
              href="mailto:sasapotezica@proton.me"
              aria-label="Email Saša Potežica"
            >
              Email <HiOutlineMail size={30} />
            </a>
          </li>
          <li className="ml-[-100px] flex h-[60px] w-[160px] items-center justify-between bg-[#565f69] px-4 transition-all duration-300 hover:ml-[-10px]">
            <a
              className="flex justify-between items-center w-full text-gray-300"
              href={`${process.env.PUBLIC_URL}/Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume"
            >
              Resume <BsFillPersonLinesFill size={30} />
            </a>
          </li>
        </ul>
      </aside>
    </header>
  );
};

export default Navbar;
