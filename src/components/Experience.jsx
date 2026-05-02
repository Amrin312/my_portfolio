import React from "react";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Codim Solutions & Services LLP",
    duration: "Mar 2024 – Present",
    stack: "React.js, Node.js, Express.js, MongoDB, Redux, Tailwind",
    points: [
      "Developed end-to-end features across frontend and backend ensuring scalability",
      "Built reusable UI components and implemented Redux for state management",
      "Optimized performance using code splitting & lazy loading (~30% faster load)",
      "Designed REST APIs and optimized database queries",
      "Collaborated with backend and QA teams for production-ready releases",
    ],
  },
  {
    role: "Junior Web Developer",
    company: "EITB Global Solutions",
    duration: "Aug 2023 – Dec 2023",
    stack: "React.js, Redux, Tailwind CSS",
    points: [
      "Developed reusable components and integrated REST APIs",
      "Built responsive mobile-first UI using Tailwind CSS",
      "Resolved UI performance and rendering issues",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Codim Solutions & Services LLP",
    duration: "Dec 2022 – Jul 2023",
    stack: "React.js, Redux, Tailwind CSS",
    points: [
      "Built responsive UI using modern CSS techniques",
      "Worked on component-based architecture in React",
      "Collaborated with designers to implement UI/UX",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10">
          Work Experience
        </h2>

        <div className="relative border-l border-gray-300 dark:border-gray-700">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-10 ml-6">
              
              {/* Timeline Dot */}
              <span className="absolute w-3 h-3 bg-blue-600 rounded-full -left-1.5"></span>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {exp.role} — <span className="text-blue-600">{exp.company}</span>
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {exp.duration}
              </p>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                <strong>Tech:</strong> {exp.stack}
              </p>

              <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;