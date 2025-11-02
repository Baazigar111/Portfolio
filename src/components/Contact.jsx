import React from "react";

const Contact = () => (
  <section className="w-full flex justify-center py-12 bg-transparent">
    <div className="max-w-md w-full p-6 bg-[#1e233b] rounded-2xl shadow-xl text-white">
      <h2 className="text-2xl font-bold text-purple-400 mb-4">Contact Me</h2>
      <p>Email: <a href="mailto:wwwankitgupta7@gmail.com" className="text-purple-300 hover:underline">wwwankitgupta7@gmail.com</a></p>
      <p>LinkedIn: <a href="https://www.linkedin.com/in/ankit-kumar-gupta-060186285/" className="text-purple-300 hover:underline" target="_blank" rel="noreferrer">linkedin.com/in/ankit-kumar-gupta-060186285/</a></p>
      <p>GitHub: <a href="https://github.com/Baazigar111" className="text-purple-300 hover:underline" target="_blank" rel="noreferrer">github.com/Baazigar111</a></p>
    </div>
  </section>
);

export default Contact;
