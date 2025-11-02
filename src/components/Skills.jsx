import React from "react";

const skills = [
  "JavaScript", "C++ Programming", "Data Structures", "Python", "HTML", "CSS", 
  "Git", "MySQL", "Express.js", "MongoDB", "React", "Node.js", "Postman", 
  "REST API", "Flask", "Artificial intelligence", "C Programming"
];

const Skills = () => (
  <section className="w-full flex justify-center py-8 bg-gradient-to-l from-gray-900 via-gray-800 to-gray-900">
    <div className="w-full max-w-4xl px-4 py-6 bg-[#1e293b] rounded-3xl shadow-lg text-white">
      <h2 className="text-3xl font-bold mb-6 text-purple-400 text-center">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill, idx) => (
          <div key={idx} className="bg-gradient-to-tr from-purple-600 via-pink-500 to-red-500 rounded-xl py-2 px-4 text-center font-semibold shadow-md hover:scale-110 transform transition duration-300 cursor-default text-white">
            {skill}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
