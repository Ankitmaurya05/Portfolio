import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Languages",
    icon: "💻",
    skills: ["C", "C++", "JavaScript", "PHP", "JSON"],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React.js", "jQuery"],
  },
  {
    title: "Backend",
    icon: "🛠️",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: "🗄️",
    skills: ["MongoDB"],
  },
  {
    title: "Tools",
    icon: "⚙️",
    skills: ["Git", "GitHub", "REST API", "Responsive Design"],
  }
];

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Skills & Expertise
          </span>
        </h2>
        <p className="text-gray-500 text-lg">
          Technologies I work with to bring ideas to life
        </p>
      </div>

      <div
        className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {skillCategories.map((category, idx) => (
          <div
            key={category.title}
            className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 
                       transition-transform duration-300 border border-gray-100"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">{category.icon}</div>
              <h3 className="text-xl font-semibold">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-gray-100 text-sm text-gray-600 
                             hover:bg-gray-200 hover:text-gray-900 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
