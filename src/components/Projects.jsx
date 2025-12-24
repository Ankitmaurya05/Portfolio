import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Full-Stack Ecommerce Web Application",
    description:
      "A complete MERN-based ecommerce platform featuring secure authentication, product management, cart & checkout flow, role-based dashboards, and real-time order handling. Designed for scalability, performance, and real-world business use.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    features: [
      "JWT authentication with OTP verification",
      "Role-based access (Admin & User)",
      "Product, cart & order management",
      "Secure APIs with protected routes",
      "Real-time order & data updates"
    ],
    gradient: "from-purple-500 to-pink-500",
    github: "https://github.com/Ankitmaurya05",
    live: "https://hariomfashion.onrender.com/"
  },

  {
    title: "Netflix Clone",
    description:
      "A fully responsive Netflix-inspired streaming platform built with React, featuring real-time movie data, dynamic routing, and smooth UI interactions.",
    technologies: ["React", "Tailwind CSS", "TMDB API", "Redux"],
    features: [
      "TMDB API integration for real movie data",
      "Redux for global state management",
      "Responsive UI across all devices",
      "Dynamic routing & category filtering"
    ],
    gradient: "from-indigo-500 to-purple-500",
    github: "https://github.com/Ankitmaurya05",
    live: "https://github.com/Ankitmaurya05"
  },

  {
    title: "CarApp – Vehicle Management System",
    description:
      "A full-stack vehicle management system that enables secure user access, vehicle listings, booking management, and admin-controlled dashboards.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    features: [
      "JWT authentication with OTP verification",
      "Admin & user role-based dashboards",
      "Vehicle listing & booking system",
      "Secure backend APIs",
      "Real-time data synchronization"
    ],
    gradient: "from-purple-500 to-pink-500",
    github: "https://github.com/Ankitmaurya05",
    live: "https://ankitcars.onrender.com/"
  },

  {
    title: "CRM System",
    description:
      "A full-stack CRM solution designed to manage customers, leads, and analytics with role-based access and interactive dashboards.",
    technologies: ["MERN Stack", "REST API", "JWT", "Charts.js"],
    features: [
      "Role-based access control",
      "Interactive dashboards with analytics",
      "Secure REST APIs",
      "Real-time notifications & updates"
    ],
    gradient: "from-pink-500 to-indigo-500",
    github: "https://github.com/Ankitmaurya05",
    live: "https://your-crm-demo.com"
  }
];


const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-gray-500 text-lg">Some of my recent full-stack work</p>
      </div>

      <div
        className={`grid lg:grid-cols-2 gap-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {projects.map((project, idx) => (
          <div
            key={project.title}
            className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {/* Header Gradient */}
            <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
              <span className="text-white text-4xl font-bold opacity-80">
                {project.title.split(" ")[0]}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold">{project.title}</h3>

              <p className="text-gray-600">{project.description}</p>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="font-semibold text-sm text-indigo-500">Key Features:</h4>
                <ul className="space-y-1">
                  {project.features.map((feature) => (
                    <li key={feature} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-indigo-500 mt-0.5">▹</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons With URLs */}
              <div className="flex gap-3 pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  className="px-4 py-2 text-sm border border-indigo-500 text-indigo-600 rounded-md flex items-center gap-2 hover:bg-indigo-500 hover:text-white transition"
                >
                  <span>💻</span> Code
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  className="px-4 py-2 text-sm bg-indigo-500 text-white rounded-md flex items-center gap-2 hover:bg-indigo-600 transition"
                >
                  <span>🚀</span> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
