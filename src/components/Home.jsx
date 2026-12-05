import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import Typewriter from "./Typewriter";

const Home = () => {
  return (
    <section
      id="home"
      className="scroll-mt-20 flex min-h-screen w-full items-center bg-[#0a192f] text-gray-300"
    >
      <div className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-28">
        <p className="text-teal-400">Hi, my name is</p>
        <h1 className="mt-2 break-words text-4xl font-bold leading-tight text-[#ccd6f6] sm:text-7xl">
          Saša Potežica
        </h1>
        <h2 className="break-words text-3xl font-bold leading-tight text-[#8892b0] sm:text-6xl">
          I'm a Software Engineer
        </h2>
        <p className="mt-4 text-2xl text-gray-400 sm:text-3xl">
          I use{" "}
          <Typewriter
            speed={100}
            words={[
              "React",
              "Tailwind",
              "JavaScript",
              "Node",
              "TypeScript",
              "ReactNative",
            ]}
          />
        </p>
        <p className="max-w-[700px] pb-4 pt-5 leading-relaxed text-[#8892b0]">
          I'm a software engineer specializing in building and designing
          exceptional digital experiences. Currently, I'm focused on building
          responsive MERN-stack web applications.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#work"
            className="group my-2 inline-flex items-center border-2 border-gray-300 px-5 py-3 text-white transition-colors hover:border-teal-700 hover:bg-teal-700"
          >
            View Work
            <HiArrowNarrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="my-2 inline-flex w-[140px] items-center justify-center border-2 border-gray-300 px-5 py-3 text-white transition-colors hover:border-teal-700 hover:bg-teal-700"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
