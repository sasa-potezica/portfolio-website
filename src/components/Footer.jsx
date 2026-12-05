import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex min-h-16 w-full flex-wrap items-center justify-center gap-6 bg-[#0a192f] px-4 py-4">
      <nav aria-label="Footer social links" className="flex items-center gap-6">
        <a
          rel="noreferrer"
          target="_blank"
          className="text-gray-300 transition-colors hover:text-teal-300"
          href="https://www.linkedin.com/in/sasa-potezica-539727298"
          aria-label="LinkedIn profile"
        >
          <FaLinkedin size={24} aria-hidden="true" />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          className="text-gray-300 transition-colors hover:text-teal-300"
          href="https://github.com/sasa-potezica"
          aria-label="GitHub profile"
        >
          <FaGithub size={24} aria-hidden="true" />
        </a>
      </nav>
      <p className="text-center text-sm text-gray-300">
        Saša Potežica &copy; {currentYear}
      </p>
    </footer>
  );
}

export default Footer;
