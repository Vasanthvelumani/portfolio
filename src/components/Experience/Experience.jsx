import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-800 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Experience
        </h2>

        <div className="max-w-5xl mx-auto bg-slate-900 rounded-2xl p-10 shadow-lg">

          <div className="flex items-center gap-4">

            <FaBriefcase className="text-cyan-400 text-5xl"/>

            <div>

              <h3 className="text-3xl font-bold">
                Java Full Stack Developer Intern
              </h3>

              <p className="text-gray-400 mt-2">
                Novitech R&D Pvt Ltd
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3 mt-8 text-gray-400">

            <FaCalendarAlt/>

            <span>
              6 Months Internship
            </span>

          </div>

          <div className="mt-10 space-y-5">

            <div className="flex gap-3">
              <FaCheckCircle className="text-cyan-400 mt-1"/>
              <p>Developed responsive web applications using Java and React.</p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-cyan-400 mt-1"/>
              <p>Designed and managed MySQL databases and SQL queries.</p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-cyan-400 mt-1"/>
              <p>Built REST APIs and integrated frontend with backend.</p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-cyan-400 mt-1"/>
              <p>Collaborated using Git and participated in code reviews.</p>
            </div>

            <div className="flex gap-3">
              <FaCheckCircle className="text-cyan-400 mt-1"/>
              <p>Improved application performance and fixed bugs.</p>
            </div>

          </div>

          <div className="mt-12 flex flex-wrap gap-4">

            {[
              "Java",
              "React",
              "HTML",
              "CSS",
              "JavaScript",
              "MySQL",
              "SQL",
              "Git"
            ].map((tech)=>(
              <span
                key={tech}
                className="bg-cyan-500 px-4 py-2 rounded-full text-sm font-semibold"
              >
                {tech}
              </span>
            ))}

          </div>

        </div>

      </motion.div>
    </section>
  );
}

export default Experience;