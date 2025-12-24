import { useEffect, useRef, useState } from "react";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Bhagvaan Mahaveer College",
    year: "2022 – 2025",
  },
  {
    degree: "Higher Secondary Certificate (H.S.C)",
    institution: "Shree Gurukrupa Vidhya Sankul",
    year: "2020 – 2022",
  },
  {
    degree: "Secondary School Certificate (S.S.C)",
    institution: "Shree Gurukrupa Vidhya Sankul",
    year: "2020",
  }
];

const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Easy Skill Career Academy",
  }
];

const Education = () => {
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
      id="education"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Education & Certifications
        </h2>
        <p className="text-gray-600 text-lg">
          My academic journey and professional certifications
        </p>
      </div>

      {/* Grid */}
      <div
        className={`grid md:grid-cols-2 gap-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Education */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">🎓</span> Education
          </h3>

          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h4 className="font-bold text-lg mb-2">{edu.degree}</h4>
              <p className="text-gray-700 font-semibold">{edu.institution}</p>
              <p className="text-sm text-gray-500">{edu.year}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">🏅</span> Certifications
          </h3>

          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h4 className="font-bold text-lg mb-2">{cert.title}</h4>
              <p className="text-gray-700 font-semibold">{cert.issuer}</p>
            </div>
          ))}

          <div className="border-2 border-dashed border-indigo-300 rounded-xl p-6 text-center">
            <p className="text-gray-500">More certifications coming soon...</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
