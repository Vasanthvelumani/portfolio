import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiMysql,
  SiSpringboot,
  SiPostman,
  SiPhp,
} from "react-icons/si";

import { motion } from "framer-motion";

const skills = [
  {
    name: "Java",
    icon: <FaJava />,
    color: "text-red-500",
  },

  {
    name: "React",
    icon: <FaReact />,
    color: "text-cyan-400",
  },

  {
    name: "HTML",
    icon: <FaHtml5 />,
    color: "text-orange-500",
  },

  {
    name: "CSS",
    icon: <FaCss3Alt />,
    color: "text-blue-500",
  },

  {
    name: "JavaScript",
    icon: <FaJs />,
    color: "text-yellow-400",
  },

  {
    name: "Spring Boot",
    icon: <SiSpringboot />,
    color: "text-green-500",
  },

  {
    name: "PHP",
    icon: <SiPhp />,
    color: "text-indigo-400",
  },

  {
    name: "MySQL",
    icon: <SiMysql />,
    color: "text-blue-400",
  },

  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "text-orange-600",
  },

  {
    name: "GitHub",
    icon: <FaGithub />,
    color: "text-white",
  },

  {
    name: "Postman",
    icon: <SiPostman />,
    color: "text-orange-500",
  },

  {
    name: "SQL",
    icon: <SiMysql />,
    color: "text-cyan-500",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400">
          My Skills
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Technologies I use to build modern web applications.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">

          {skills.map((skill) => (

            <div
              key={skill.name}
              className="bg-slate-800 rounded-xl p-8 text-center hover:scale-110 transition duration-300 shadow-lg cursor-pointer"
            >
              <div
                className={`text-6xl ${skill.color} flex justify-center`}
              >
                {skill.icon}
              </div>

              <h3 className="mt-5 font-semibold">
                {skill.name}
              </h3>
            </div>

          ))}

        </div>

      </motion.div>
    </section>
  );
}

export default Skills;