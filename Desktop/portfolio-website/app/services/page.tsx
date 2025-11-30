"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Services() {
  const services = [
    {
      title: "Full Stack Web Development",
      description:
        "Complete end-to-end web application development using the MERN stack. From concept to deployment, I build scalable and maintainable applications.",
      features: [
        "React Frontend",
        "Node.js Backend",
        "MongoDB Database",
        "REST APIs",
        "Authentication & Authorization",
        "Deployment & Maintenance",
      ],
    },
    {
      title: "Frontend Development",
      description:
        "Modern, responsive UI/UX implementation with React.js. I create beautiful, performant interfaces that users love to interact with.",
      features: [
        "Component Architecture",
        "State Management",
        "Responsive Design",
        "Performance Optimization",
        "SEO Optimization",
        "Browser Compatibility",
      ],
    },
    {
      title: "Backend Development",
      description:
        "Robust server-side architecture with Node.js and Express. I design efficient APIs and database systems that scale with your needs.",
      features: [
        "RESTful APIs",
        "Database Design",
        "Authentication",
        "Error Handling",
        "Caching Strategies",
        "Security Implementation",
      ],
    },
    {
      title: "API Development & Integration",
      description:
        "Building and integrating powerful APIs that connect your application with third-party services seamlessly.",
      features: [
        "REST API Design",
        "API Documentation",
        "Third-party Integration",
        "Error Handling",
        "Rate Limiting",
        "API Security",
      ],
    },
    {
      title: "Database Design & Optimization",
      description:
        "Expert database architecture design and optimization for MongoDB and SQL databases. Ensuring data integrity and query performance.",
      features: [
        "Schema Design",
        "Indexing Strategy",
        "Query Optimization",
        "Data Validation",
        "Backup & Recovery",
        "Scalability Planning",
      ],
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing support and maintenance for your web applications. Bug fixes, updates, and continuous improvements.",
      features: [
        "Bug Fixes",
        "Feature Updates",
        "Performance Monitoring",
        "Security Patches",
        "Code Reviews",
        "24/7 Support",
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="section-title">Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I offer comprehensive web development services tailored to your needs. Whether you need a complete
            application or specific development expertise, I'm here to help.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div key={i} className="card-hover">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-wider text-gray-400 font-semibold">Features:</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start">
                        <span className="text-blue-400 mr-3 font-bold">✓</span>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-16">My Process</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your goals and requirements" },
              { step: "02", title: "Planning", desc: "Creating a detailed project plan and timeline" },
              { step: "03", title: "Development", desc: "Building with best practices and clean code" },
              { step: "04", title: "Deployment", desc: "Testing, optimization, and going live" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-4 opacity-50">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/20 to-blue-400/20 border border-blue-600/30 rounded-lg p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-8">
            Have a project in mind? Let's discuss how I can help bring your vision to life.
          </p>
          <a href="/contact" className="btn-primary">
            Get Started Now
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
