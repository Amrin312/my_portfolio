import React from 'react'

const About = () => {
  return (
    <section
      id="about"
      className="py-20 border-t"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl space-y-6">

          {/* Section Title */}
          <h2 className="text-3xl font-semibold text-gray-900">
            About
          </h2>

          {/* Paragraph 1 */}
          <p className="text-gray-700">
            I am a full-stack developer with professional experience building
            internal dashboards, admin panels, and customer-facing web
            applications used in live production environments.
          </p>

          {/* Paragraph 2 */}
          <p className="text-gray-700">
            My core stack includes React, Node.js, and SQL-based systems.
            I focus on predictable UI behavior, clean API design,
            and codebases that teams can maintain and extend over time.
          </p>

          {/* Paragraph 3 */}
          <p className="text-gray-700">
            I’ve worked with distributed teams and clients across
            EU and India, collaborating within CET–IST overlaps
            and delivering features with clear ownership and accountability.
          </p>

        </div>
      </div>
    </section>
  )
}

export default About