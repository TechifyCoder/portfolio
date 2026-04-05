import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => setSelectedProject(project);
  const handleCloseModal = () => setSelectedProject(null);

  return (
    <section id="work" className="py-24 font-sans relative bg-black">
      {/* Section Title */}
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl font-bold text-white tracking-wider">PROJECTS</h2>
        <div className="w-24 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies.
        </p>
      </div>

      {/* Projects Grid - Centered & Larger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  ">
        <div className="grid gap-12 grid-cols-1 md:grid-cols-2 justify-items-center">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleOpenModal(project)}
              className="w-full max-w-2xl border border-gray-800 bg-gray-900/50 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-purple-500/10 text-xs font-semibold text-purple-400 border border-purple-500/20 rounded-full px-3 py-1.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden relative flex flex-col md:flex-row">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-gray-800/80 rounded-full text-white text-2xl hover:bg-purple-600 transition-colors"
            >
              &times;
            </button>

            <div className="w-full md:w-1/2 bg-gray-950 flex items-center justify-center p-6">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-auto max-h-[60vh] object-contain rounded-lg"
              />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-gray-400 mb-8 text-base md:text-lg leading-relaxed">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-purple-500/10 text-sm font-medium text-purple-400 border border-purple-500/20 rounded-full px-4 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-auto">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white px-6 py-3 rounded-xl text-base font-semibold text-center transition-colors"
                >
                  Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl text-base font-semibold text-center transition-colors shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;