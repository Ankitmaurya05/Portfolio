import { useEffect, useState } from "react";

const Hero = () => {
  const [text, setText] = useState("");
  const skills = ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript"];
  const [skillIndex, setSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentSkill = skills[skillIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentSkill.length) {
          setText(currentSkill.slice(0, text.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setIsDeleting(false);
          setSkillIndex((prev) => (prev + 1) % skills.length);
        }
      }
    }, isDeleting ? 50 : 120);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, skillIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">

      {/* Floating background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "8s" }}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Ankit Maurya
          </h1>

          <div className="text-2xl md:text-4xl font-semibold text-gray-800">
            MERN Stack Developer
          </div>

          {/* Typing effect */}
          <div className="h-12 md:h-16 flex items-center justify-center">
            <p className="text-xl md:text-2xl text-gray-600">
              Specialized in{" "}
              <span className="text-indigo-500 font-mono">{text}</span>
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          I build modern, scalable, clean web applications with optimized frontend and secure backend architecture.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">

          {/* Hire Me */}
          <button className="px-8 py-3 text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold text-lg flex items-center gap-2 transition transform hover:scale-105">
            Hire Me
            <span className="text-xl">➡️</span>
          </button>

          {/* Download Resume */}
          <a
            href="https://drive.google.com/file/d/1cpcnV6_cDiwuX_xy5r7Js6B5gzbjCiiT/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="px-8 py-3 border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg font-semibold text-lg flex items-center gap-2 transition transform hover:scale-105">
              <span className="text-xl">⬇️</span>
              Download Resume
            </button>
          </a>

        </div>
      </div>

    </section>
  );
};

export default Hero;
