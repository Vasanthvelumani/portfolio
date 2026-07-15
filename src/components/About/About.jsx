import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaGraduationCap,
  FaProjectDiagram,
  FaBriefcase,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-800 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Heading */}
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-6">
          About Me
        </h2>

        {/* Description */}
        <p className="text-center max-w-4xl mx-auto text-gray-300 text-lg leading-9">
          I am an aspiring <strong>Java Full Stack Developer</strong> with
          6 months of internship experience in Java Full Stack Development.
          I enjoy developing responsive and database-driven web applications
          using <strong>Java, React, SQL, MySQL, HTML, CSS,</strong> and{" "}
          <strong>JavaScript</strong>.
          <br />
          <br />
          I am passionate about learning new technologies, solving real-world
          problems, and continuously improving my technical skills.
        </p>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

          {/* Internship */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="bg-slate-900 rounded-xl p-8 text-center shadow-lg"
          >
            <FaBriefcase className="text-5xl text-cyan-400 mx-auto mb-5" />

            <h3 className="text-4xl font-bold text-white">
              6+
            </h3>

            <p className="mt-3 text-gray-400">
              Months Internship
            </p>
          </motion.div>

          {/* CGPA */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="bg-slate-900 rounded-xl p-8 text-center shadow-lg"
          >
            <FaGraduationCap className="text-5xl text-cyan-400 mx-auto mb-5" />

            <h3 className="text-4xl font-bold text-white">
              8.96
            </h3>

            <p className="mt-3 text-gray-400">
              CGPA
            </p>
          </motion.div>

          {/* Projects */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="bg-slate-900 rounded-xl p-8 text-center shadow-lg"
          >
            <FaProjectDiagram className="text-5xl text-cyan-400 mx-auto mb-5" />

            <h3 className="text-4xl font-bold text-white">
              2+
            </h3>

            <p className="mt-3 text-gray-400">
              Major Projects
            </p>
          </motion.div>

          {/* Graduation */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="bg-slate-900 rounded-xl p-8 text-center shadow-lg"
          >
            <FaLaptopCode className="text-5xl text-cyan-400 mx-auto mb-5" />

            <h3 className="text-4xl font-bold text-white">
              2026
            </h3>

            <p className="mt-3 text-gray-400">
              Graduation Year
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

export default About;