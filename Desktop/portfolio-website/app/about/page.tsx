"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div>
              <img
                src="/my-image.jpeg"
                alt="Abdelwahed Salah"
                className="w-full rounded-lg border-2 border-blue-600/30 shadow-lg"
              />
            </div>

            {/* Content */}
            <div>
              <h1 className="section-title">About Me</h1>

              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                I'm Abdelwahed Salah, a passionate Software Engineering student
                with specialized expertise in MERN Stack development. My journey
                in web development has been driven by a deep curiosity about
                building robust, scalable applications that solve real-world
                problems.
              </p>

              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                My expertise spans across the entire development lifecycle -
                from crafting responsive, modern user interfaces with React.js
                to designing efficient backend architectures with Node.js and
                Express. I'm particularly interested in creating seamless user
                experiences backed by powerful, reliable systems.
              </p>

              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Beyond coding, I continuously strive to learn new technologies
                and enhance my skills to build impactful and reliable solutions.
                I believe in writing clean, maintainable code and following
                industry best practices.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="card-hover text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    5+
                  </div>
                  <p className="text-gray-400">Projects</p>
                </div>
                <div className="card-hover text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    3+
                  </div>
                  <p className="text-gray-400">Years Learning</p>
                </div>
                <div className="card-hover text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    100%
                  </div>
                  <p className="text-gray-400">Dedication</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-16">
            Technical Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Frontend */}
            <div className="card-hover">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">
                Frontend
              </h3>
              <div className="space-y-4">
                {[
                  "React.js",
                  "JavaScript",
                  "TypeScript",
                  "Tailwind CSS",
                  "HTML/CSS",
                  "Responsive Design",
                ].map((skill) => (
                  <div key={skill}>
                    <p className="text-white font-medium mb-2">{skill}</p>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                        style={{ width: "90%" }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="card-hover">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">Backend</h3>
              <div className="space-y-4">
                {[
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "REST APIs",
                  "Authentication",
                  "Database Design",
                ].map((skill) => (
                  <div key={skill}>
                    <p className="text-white font-medium mb-2">{skill}</p>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="mt-12 card-hover">
            <h3 className="text-2xl font-bold text-blue-400 mb-6">
              Tools & Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Git",
                "GitHub",
                "VS Code",
                "Postman",
                "MongoDB Compass",
                "Docker",
                "Webpack",
                "npm/yarn",
              ].map((tool) => (
                <div
                  key={tool}
                  className="bg-slate-700/50 border border-blue-600/20 rounded-lg p-4 text-center hover:border-blue-600/50 transition-colors"
                >
                  <p className="text-gray-300 font-medium">{tool}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
