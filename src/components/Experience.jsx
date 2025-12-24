import { useEffect, useRef, useState } from "react";

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto"  
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Experience
        </h2>
        <p className="text-gray-600 text-lg">
          My professional journey in web development
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div
        className={`relative max-w-4xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Timeline vertical line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500"></div>

        {/* Timeline item */}
        <div className="relative">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">

            {/* Timeline dot */}
            <div className="absolute left-8 md:left-1/2 -ml-2 w-4 h-4 bg-indigo-500 rounded-full shadow-md z-10"></div>

            {/* Left side time */}
            <div className="ml-20 md:ml-0 md:w-1/2 md:pr-12 md:text-right">
              <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold mb-2">
                June 2025 – November 2025
              </span>
            </div>

            {/* Right side content */}
            <div className="ml-20 md:ml-0 md:w-1/2 md:pl-12">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-indigo-100">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">MERN Stack Intern</h3>
                    <p className="text-gray-500 font-semibold">BIMFROX</p>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 text-gray-600">
                  {[
                    "Worked on MERN stack projects with real-world applications",
                    "Developed responsive interfaces with React.js and Tailwind",
                    "Integrated REST APIs and built protected routes",
                    "Delivered production-ready code and features",
                    "Collaborated in an agile team environment with Git workflow",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-500 mt-1">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
