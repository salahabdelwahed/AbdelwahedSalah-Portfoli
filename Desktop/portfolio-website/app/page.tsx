"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div
              className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                  Abdelwahed
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                A passionate MERN Stack Web Developer & Software Engineering student specialized in building scalable,
                high-performance web applications.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/contact" className="btn-primary inline-block text-center">
                  Get In Touch
                </Link>
                <Link href="/about" className="btn-secondary inline-block text-center">
                  Learn More
                </Link>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">Tech Stack</p>
                <div className="flex flex-wrap gap-3">
                  {["React", "Node.js", "Express", "MongoDB", "JavaScript", "TypeScript"].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-800 border border-blue-600/30 text-blue-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div
              className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg blur-3xl opacity-20 animate-pulse"></div>
                <img
                  src="/developer-coding.png"
                  alt="Developer working"
                  className="relative w-full rounded-lg border border-blue-600/30 shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center">What I Do</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend Development",
                description: "Modern, responsive UI built with React.js and Tailwind CSS",
                icon: "💻",
              },
              {
                title: "Backend Development",
                description: "Scalable server-side applications with Node.js and Express",
                icon: "⚙️",
              },
              {
                title: "Database Design",
                description: "Robust database architectures using MongoDB and SQL",
                icon: "🗄️",
              },
            ].map((item, i) => (
              <div key={i} className="card-hover group">
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Build Something Amazing?</h2>
          <p className="text-xl text-gray-400 mb-8">Let's collaborate and create impactful web solutions together.</p>
          <Link href="/contact" className="btn-primary inline-block">
            Start A Project
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
