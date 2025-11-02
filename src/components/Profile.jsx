import React from "react";
import profilePic from "../assets/your-profile.jpg"; // Place your image in src/assets/

const Profile = () => (
  <section className="w-full flex flex-col items-center justify-center py-10 bg-transparent">
    <img
      src={profilePic}
      alt="Your Name"
      className="w-40 h-40 rounded-full border-4 border-purple-600 shadow-xl object-cover"
    />
    <h1 className="mt-6 text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
      Ankit Kumar Gupta
    </h1>
    <p className="mt-2 text-lg text-gray-300 text-center px-4">
      Aspiring Full-Stack Developer & AI Enthusiast
    </p>
  </section>
);

export default Profile;
