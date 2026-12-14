import { ArrowDown } from "lucide-react";
import React from "react";
import RESUME from '../assets/amrin_resume.pdf';

const Home = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 text-center mt-10">

        <div className="max-w-3xl mx-auto space-y-6">

          <p className="uppercase tracking-widest text-xs md:text-sm text-gray-500 dark:text-gray-400 border border-gray-300 dark:border-gray-600 
                         text-gray-800 dark:text-gray-200 inline-flex p-2 rounded-lg">
            3 Years Experience
          </p>

          <h1 className="text-2xl md:text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            MERN Stack Developer building
            <span className="block text-indigo-500 dark:text-indigo-400">
              scalable & user-focused web apps
            </span>
          </h1>

          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
            I design and develop fast, responsive applications using React, Node.js, TypeScript, JavaScript and modern web technologies.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">

            <a
              href={RESUME}
              download
              target="_blank"
              className="px-6 py-3 text-sm font-medium rounded-md 
                         bg-gray-900 text-white 
                         dark:bg-white dark:text-gray-900 
                         hover:opacity-90 transition flex items-center
                         gap-2"
            >
              Download CV
              <ArrowDown className="w-4" />
            </a>

            <a
              href="#projects"
              className="px-6 py-3 text-sm font-medium rounded-md 
                         border border-gray-300 dark:border-gray-600 
                         text-gray-800 dark:text-gray-200 
                         hover:border-gray-400 transition"
            >
              View Projects
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;