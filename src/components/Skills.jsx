import React from "react";
import HTML from "../assets/html.png";
import CSS from "../assets/css.png";
import JavaScript from "../assets/javascript.png";
import ReactImg from "../assets/react.png";
import TypeScript from "../assets/typescript.png";
import Node from "../assets/node.png";
import Github from "../assets/github.png";
import MongoDB from "../assets/mongo.png";

const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-20 w-full bg-[#0a192f] py-24 text-gray-300"
    >
      <div className="mx-auto flex w-full max-w-[1000px] flex-col justify-center px-4">
        <div>
          <h2 className="inline-block border-b-4 border-teal-400 text-4xl font-bold">
            Skills
          </h2>
          <p className="py-4">These are the technologies I've worked with.</p>
        </div>
        <div className="grid w-full grid-cols-2 gap-4 py-8 text-center sm:grid-cols-4">
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={HTML} alt="" />
              <p className="my-4">HTML</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={CSS} alt="" />
              <p className="my-4">CSS</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={JavaScript} alt="" />
              <p className="my-4">JAVASCRIPT</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={TypeScript} alt="" />
              <p className="my-4">TYPESCRIPT</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={ReactImg} alt="" />
              <p className="my-4">REACT</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={Node} alt="" />
              <p className="my-4">NODE</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={Github} alt="" />
              <p className="my-4">GIT</p>
            </a>
          </div>
          <div className="rounded-md shadow-md shadow-[#040c16] transition-transform duration-300 hover:-translate-y-1">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`${process.env.PUBLIC_URL}/Certifications.pdf`}
              className="flex h-full flex-col items-center justify-center p-4"
            >
              <img className="h-20 w-20 object-contain" src={MongoDB} alt="" />
              <p className="my-4">MONGODB</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
