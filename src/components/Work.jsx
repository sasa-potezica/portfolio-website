import React from "react";
import realEstate from "../assets/projects/realestate.jpg";
import netflixImg from "../assets/projects/netflix.jpg";
import cryptoImg from "../assets/projects/CryptoBase.jpg";
import HooBank from "../assets/projects/HooBank.jpg";
import Fitness from "../assets/projects/Fitness.jpg";
import ThreadAI from "../assets/projects/ThreadAI.jpg";

const projects = [
  {
    name: "Netflix Clone",
    description:
      "Dive into seamless streaming with this project, featuring dynamic UI design and real-time data management.",
    image: netflixImg,
    demo: "https://netflix-clone-dev-14ed8.web.app/",
    code: "https://github.com/sasa-potezica/netflix-clone",
  },
  {
    name: "CryptoBase",
    description:
      "Your go-to app for exploring and analyzing crypto coin data, with the added convenience of saving preferences to your account.",
    image: cryptoImg,
    demo: "https://sp-crypto-project.web.app/",
    code: "https://github.com/sasa-potezica/crypto-project",
  },
  {
    name: "HooBank",
    description:
      "Experience the future of banking with HooBank, the next-generation payment method offering seamless transactions and advanced financial management features.",
    image: HooBank,
    demo: "https://sp-bank-app.netlify.app/",
    code: "https://github.com/sasa-potezica/bank-app",
  },
  {
    name: "HomeLand",
    description:
      "Discover your dream property with HomeLand, a user-friendly website offering comprehensive real estate listings and intuitive search tools for finding your perfect home.",
    image: realEstate,
    demo: "https://sp-real-estate.netlify.app/",
    code: "https://github.com/sasa-potezica/real-estate",
  },
  {
    name: "ThreadAI",
    description:
      "Unlock your perfect tee with your AI-powered T-shirt design hub. Tailor-made designs at your fingertips. Unleash your creativity effortlessly.",
    image: ThreadAI,
    demo: "https://sp-threadai.netlify.app/",
    code: "https://github.com/sasa-potezica/ThreadAI",
  },
  {
    name: "EvoGym",
    description:
      "Explore dynamic gym membership options on EvoGym's website, designed to help you reach your fitness goals with ease and convenience.",
    image: Fitness,
    demo: "https://sp-gym-app.netlify.app/",
    code: "https://github.com/sasa-potezica/evo-gym",
  },
];

const Work = () => {
  return (
    <section
      id="work"
      className="scroll-mt-20 w-full bg-[#0a192f] py-24 text-gray-300"
    >
      <div className="mx-auto flex w-full max-w-[1000px] flex-col justify-center px-4">
        <div className="mb-8">
          <h2 className="inline-block border-b-4 border-teal-400 text-4xl font-bold text-gray-300">
            Work
          </h2>
          <p className="py-6">A selection of recent projects.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              style={{
                backgroundImage: `linear-gradient(to top, rgba(10, 25, 47, 0.98), rgba(10, 25, 47, 0.18)), url(${project.image})`,
              }}
              className="flex min-h-[320px] items-end overflow-hidden rounded-md bg-cover bg-center shadow-lg shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="w-full p-5">
                <h3 className="text-2xl font-bold tracking-wide text-white">
                  {project.name}
                </h3>
                <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-gray-200">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.demo}
                    className="rounded-md bg-white px-4 py-2 font-semibold text-gray-800 transition-colors hover:bg-teal-300"
                  >
                    Live demo
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.code}
                    className="rounded-md border border-white px-4 py-2 font-semibold text-white transition-colors hover:bg-white hover:text-gray-800"
                  >
                    Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
