"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  const bg = darkMode
    ? "min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100"
    : "min-h-screen bg-white text-gray-900";

  const card = darkMode
    ? "bg-gray-900 border border-gray-800 text-gray-100"
    : "bg-gray-100 border border-gray-300 text-gray-900";

  const textSecondary = darkMode ? "text-gray-400" : "text-gray-600";

  return (
    <div className={bg}>
      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold tracking-wide">Hussein Yussuf's Portfolio</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20 px-6"
      >
          <img
            src="/myphoto.jpg"
            alt="profile"
            className="w-32 h-32 mx-auto rounded-full border-4 border-indigo-500 shadow-lg mb-6"
          />  
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
          Hussein Mubarrack Yussuf
        </h2>
        <p className={`text-lg ${textSecondary} max-w-2xl mx-auto`}>
          Frontend Developer building modern, fast, and responsive web applications using React and cutting-edge technologies.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="mailto:yousufhussein28@gmail.com?subject=Job Opportunity&body=Hello Hussein, I would like to discuss an opportunity with you.">
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg">
                  Contact Me
                </button>
              </a>
          <a href="/Hussein_Yussuf_CV.pdf" download>
            <button className={`px-6 py-3 rounded-lg transition ${darkMode ? "border border-gray-500 hover:bg-gray-800" : "border border-gray-400 hover:bg-gray-200"}`}>
              Download CV
            </button>
          </a>
        </div>
      </motion.div>

      {/* Skills */}
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <h3 className="text-3xl font-semibold mb-8 text-center">Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["HTML", "CSS", "JavaScript", "React", "Python", "Git", "Tailwind", "APIs"].map((skill) => (
            <div key={skill} className={`${card} rounded-xl p-5 text-center shadow`}>
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <h3 className="text-3xl font-semibold mb-8 text-center">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Chat Application",
              desc: "Real-time chat system using sockets and threading.",
              github: "https://github.com/yousufhuss/desktop_chat_application",
            },
            {
              title: "Quiz Application",
              desc: "Interactive quiz system with timer and scoring.",
              github: "https://github.com/yousufhuss/Quiz_App",
            },
            {
              title: "Password Generator",
              desc: "Secure password generator.",
              github: "https://github.com/yousufhuss/password_generator",
            },
            {
              title: "Calculator App",
              desc: "Advanced calculator.",
              github: "https://github.com/yousufhuss/Calculator-App",
            },
          ].map((project) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={project.title}
              className={`${card} rounded-xl p-6 shadow-lg transition`}
            >
              <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
              <p className={`${textSecondary} mb-4`}>{project.desc}</p>

              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  View on GitHub
                </button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="text-center pb-16 px-6">
        <h3 className="text-3xl font-semibold mb-4">Get In Touch</h3>
        <p className={textSecondary}>yousufhussein28@gmail.com</p>
        <p className={textSecondary}>+265 986 669 992</p>
      </div>

      {/* Footer */}
      <div className="text-center text-sm pb-6 text-gray-500">
        © {new Date().getFullYear()} Hussein Yussuf
      </div>
    </div>
  );
}
