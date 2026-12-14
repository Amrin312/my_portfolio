import React from 'react';
import devTinder from "../assets/dev_tinder.png";
import aiInvoice from "../assets/ai.png";
import food_IMG from "../assets/food.png";
import kanban_board from "../assets/kanban_board.png";
import { ArrowRight } from 'lucide-react';


const projects = [
  {
    title: "DevTinder",
    image: devTinder,
    tech: ["React", "Node", "MongoDB", "Socket.io"],
    desc: "A social networking platform for developers to connect, collaborate on repos, and swipe through potential project partners.",
    live: "https://devcon.work/",
    github: "https://github.com/Amrin312/devTinder",
  },
  {
    title: "AI Invoice Generator",
    image: aiInvoice,
    desc: "Smart invoicing tool that uses AI to categorize expenses and generate professional PDFs automatically from voice input.",
    tech: ["React", "Node", "Gemini AI"],
    live: "https://invoice-app-amrin.vercel.app/",
    github: "https://github.com/Amrin312/invoice",
  },
  {
    title: "Food Application",
    image: food_IMG,
    desc: "A full-scale delivery platform featuring real-time tracking, Stripe integration, and complex cart state management.",
    tech: ["React", "Tailwind CSS", "JavaScript (ES6)"],
    github: "https://github.com/Amrin312/food_app",
  },
  {
    title: "Kanban Board",
    image: kanban_board,
    desc: "An interactive Kanban task management application featuring drag-and-drop functionality, dynamic task creation, and real-time task organization across customizable workflow columns.",
    tech: ["React", "TypeScript",  "JavaScript (ES6)", "Tailwind CSS"],
    github: "https://github.com/Amrin312/kanban_board",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <div className="flex flex-col md:flex-row gap-5 justify-between items-center">
            <h3 className="text-3xl font-semibold text-gray-900 dark:text-white">Featured Projects</h3>
            <a href="https://github.com/Amrin312" target='_blank' className="flex gap-2 text-indigo-500 hover:text-indigo-600 text-bold"> View all projects <ArrowRight className='w-4' /></a>
          </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 ">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>

                    {/* Title on image */}
                    <h3 className="absolute bottom-3 left-4 text-white text-lg font-semibold">
                      {project.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.desc}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          className="px-4 py-2 text-sm rounded-lg bg-black text-white hover:bg-gray-800 transition flex gap-2"
                        >
                          Live Demo
                          <ArrowRight className='w-4' />
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition flex gap-2"
                      >
                        GitHub
                        <ArrowRight className='w-4' />

                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
    </section>
  )
}

export default Projects