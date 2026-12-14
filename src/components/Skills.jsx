import { Database, LayoutTemplate, Server } from 'lucide-react'
import React from 'react'

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">

          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-10">
            The Core Stack
          </h2>

          {/* Group */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">

          {/* LEFT - FRONTEND */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-100 
                          bg-white dark:bg-gray-900 
                          shadow-sm hover:shadow-md transition">

            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <LayoutTemplate className="text-indigo-500" />
              Frontend
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {["React", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap"].map(skill => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium 
                            text-gray-800 dark:text-gray-200 
                            bg-gray-100 dark:bg-gray-800
                            rounded-lg 
                            hover:bg-indigo-100 dark:hover:bg-gray-700
                            hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT - BACKEND */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 
                          bg-gradient-to-br from-indigo-50 to-white 
                          dark:from-gray-800 dark:to-gray-900
                          shadow-sm hover:shadow-md transition">

            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Server className="text-indigo-500" />
              Backend
            </h4>

            <div className="flex flex-wrap gap-2">
              {["Node.js", "Express.js", "Rest APIs"].map(skill => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium 
                            text-gray-800 dark:text-gray-200 
                            bg-gray-100 dark:bg-gray-800
                            rounded-lg 
                            hover:bg-indigo-100 dark:hover:bg-gray-700
                            hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">

          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-100 
                          bg-white dark:bg-gray-900 
                          shadow-sm hover:shadow-md transition">

            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Database className="text-indigo-500" />
              Database
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {["MongoDB", "MySQL"].map(skill => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium 
                            text-gray-800 dark:text-gray-200 
                            bg-gray-100 dark:bg-gray-800
                            rounded-lg 
                            hover:bg-indigo-100 dark:hover:bg-gray-700
                            hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>


          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 
                          bg-gradient-to-br from-indigo-50 to-white 
                          dark:from-gray-800 dark:to-gray-900
                          shadow-sm hover:shadow-md transition">

            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Server className="text-indigo-500" />
              Tools & Practices
            </h4>

            <div className="flex flex-wrap gap-2">
              {["Git", "JWT", "socket.io", "Postman", "VS Code", "API Design"].map(skill => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium 
                            text-gray-800 dark:text-gray-200 
                            bg-gray-100 dark:bg-gray-800
                            rounded-lg 
                            hover:bg-indigo-100 dark:hover:bg-gray-700
                            hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>

        </div>

        </div>
      </div>
    </section>
  )
}

export default Skills