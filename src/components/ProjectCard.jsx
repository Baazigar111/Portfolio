import React from "react";

const ProjectCard = ({ image, title, link }) => (
  <div className="group relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gradient-to-r from-purple-500 via-pink-500 to-red-500 transform transition-transform duration-300 hover:scale-105 cursor-pointer bg-[#232830]">
    <img
      src={image}
      alt={title}
      className="object-cover w-full h-56 md:h-64 brightness-90 group-hover:brightness-75 transition duration-300"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-6">
      <h3 className="text-2xl text-white font-bold">{title}</h3>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="
    mt-4 px-6 py-2
    bg-gradient-to-r from-purple-400 via-pink-500 to-red-500
    text-white font-bold text-lg
    rounded-full shadow-lg
    hover:from-pink-500 hover:via-red-500 hover:to-purple-400
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2
    inline-block text-center
  "
      >
        OPEN
      </a>

    </div>
  </div>
);

export default ProjectCard;
