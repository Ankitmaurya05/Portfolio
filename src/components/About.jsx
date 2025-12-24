import { useEffect, useRef, useState } from "react";
import anku from "../assets/ank.jpg"
const About = () => {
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
      id="about"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
    >
      <div
        className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >

        {/* LEFT: CONTENT */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p className="text-lg">
              BCA student with{" "}
              <span className="text-indigo-600 font-semibold">
                6 months of MERN stack development experience
              </span>
              . Skilled in React.js, Node.js, MongoDB, and modern frontend
              technologies.
            </p>

            <p className="text-lg">
              Passionate about building{" "}
              <span className="text-purple-600 font-semibold">
                dynamic, responsive, and user-friendly applications
              </span>{" "}
              that solve real-world problems with clean code.
            </p>

            <p className="text-lg">
              I enjoy teamwork, communication, and constantly learning new
              technologies.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-transform hover:-translate-y-1">
              <div className="text-3xl font-bold text-indigo-600">6+</div>
              <div className="text-sm text-gray-500">Months Exp</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-transform hover:-translate-y-1">
              <div className="text-3xl font-bold text-purple-600">10+</div>
              <div className="text-sm text-gray-500">Projects</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-transform hover:-translate-y-1">
              <div className="text-3xl font-bold text-pink-600">100%</div>
              <div className="text-sm text-gray-500">Dedication</div>
            </div>
          </div>
        </div>

        {/* RIGHT: IMAGE BOX */}
        <div className="relative group">
          {/* Outer glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-20 blur-3xl rounded-3xl transition group-hover:opacity-30"></div>

          {/* Card Box */}
          <div className="relative bg-white border border-gray-200 rounded-3xl p-6 shadow-md overflow-hidden">
            {/* Image */}
            <img
              src={anku}
              alt="Ankit Maurya"
              className="w-full h-full object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
