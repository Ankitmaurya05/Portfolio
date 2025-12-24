import React from 'react'

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-4 md:px-8 max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Contact Me
        </h2>
        <p className="text-gray-600 text-lg mt-2">
          Feel free to reach out through any of the platforms below
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

        {/* WhatsApp */}
        <a
          href="https://wa.me/9537766568"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center text-center gap-3"
        >
          <div className="text-4xl">💬</div>
          <h3 className="text-lg font-semibold">WhatsApp</h3>
          <p className="text-gray-600 text-sm">Chat with me on WhatsApp</p>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/mauryaankit9537/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center text-center gap-3"
        >
          <div className="text-4xl">💼</div>
          <h3 className="text-lg font-semibold">LinkedIn</h3>
          <p className="text-gray-600 text-sm">Connect with me professionally</p>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/Ankitmaurya05"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center text-center gap-3"
        >
          <div className="text-4xl">🐙</div>
          <h3 className="text-lg font-semibold">GitHub</h3>
          <p className="text-gray-600 text-sm">Check out my projects</p>
        </a>

      </div>

      {/* Email */}
      <div className="text-center mt-16">
        <p className="text-gray-700 text-lg">Or send me an email:</p>
        <a
          href="mailto:ankitmaurya9537@gmail.com"
          className="text-indigo-600 font-semibold hover:underline text-xl"
        >
          ankitmaurya9537@gmail.com
        </a>
      </div>
    </section>
  );
};

export default Contact;

