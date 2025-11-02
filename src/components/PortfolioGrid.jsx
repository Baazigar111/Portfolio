import React from "react";
import ProjectCard from "./ProjectCard";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

const projects = [
  {
    image: project1,
    title: "Task Manager",
    link: "https://frontend-uuay.vercel.app/" // Replace with your actual link
  },
  {
    image: project2,
    title: "AI Interview Assistant",
    link: "https://ai-interview-theta-plum.vercel.app/"
  },
  {
    image: project3,
    title: "Currency Converter",
    link: "https://currency-converter-seven-pearl.vercel.app/"
  }
];

const PortfolioGrid = () => (
  <section className="w-full flex justify-center py-14 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
    <div className="w-full max-w-6xl px-4">
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-8 text-center">
        My Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} {...proj} />
        ))}
      </div>
    </div>
  </section>
);

export default PortfolioGrid;
