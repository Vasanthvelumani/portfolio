import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import esec from "../../assets/projects/esec.png";
import library from "../../assets/projects/library.png";

const projects = [
  {
    title: "ESEC Verify (OCVS)",
    image: esec,
    description:
      "Developed an Online Certificate Verification System (OCVS) for Erode Sengunthar Engineering College. The application enables secure certificate verification, online payment integration using Razorpay, and an admin dashboard to manage verification requests efficiently.",
    technologies: [
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "Razorpay",
    ],
    //github: "#", // Replace with your GitHub repository
    demo: "https://erode-sengunthar.ac.in/ocvs/",
  },

  {
    title: "Library Management System",
    image: library,
    description:
      "Designed and implemented a relational database for a Library Management System using MySQL. Developed normalized tables with primary and foreign key relationships, implemented joins, views, stored procedures, functions, triggers, and analytical reports to automate book issue, return, and fine calculation.",
    technologies: [
      "MySQL",
      "SQL",
      "Views",
      "Stored Procedures",
      "Functions",
      "Triggers",
    ],
    github: "#", // Replace with your GitHub repository
    demo: "#",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-4">
          My Projects
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Here are some of the projects I have developed using Java Full Stack
          and MySQL technologies.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-4 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Projects;