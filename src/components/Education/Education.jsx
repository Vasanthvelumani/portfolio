import { motion } from "framer-motion";
import { FaGraduationCap, FaCalendarAlt, FaUniversity } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
      className="bg-slate-800 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Education
        </h2>

        <div className="max-w-5xl mx-auto bg-slate-900 rounded-2xl shadow-xl p-10">

          <div className="flex items-center gap-5">

            <FaGraduationCap className="text-5xl text-cyan-400"/>

            <div>

              <h3 className="text-3xl font-bold">
                Bachelor of Engineering
              </h3>

              <p className="text-xl text-gray-400">
                Computer Science and Engineering
              </p>

            </div>

          </div>

          <div className="mt-8 space-y-5">

            <div className="flex items-center gap-3">
              <FaUniversity className="text-cyan-400"/>
              <span>
                Erode Sengunthar Engineering College
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-cyan-400"/>
              <span>
                2022 – 2026
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-cyan-400"/>
              <span>
                CGPA : <strong>8.96 / 10</strong>
              </span>
            </div>

          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">

            <div className="bg-slate-800 rounded-xl p-6 text-center">

              <h3 className="text-4xl font-bold text-cyan-400">
                8.96
              </h3>

              <p className="mt-3 text-gray-400">
                Current CGPA
              </p>

            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">

              <h3 className="text-4xl font-bold text-cyan-400">
                2026
              </h3>

              <p className="mt-3 text-gray-400">
                Graduation Year
              </p>

            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">

              <h3 className="text-4xl font-bold text-cyan-400">
                CSE
              </h3>

              <p className="mt-3 text-gray-400">
                Specialization
              </p>

            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}

export default Education;