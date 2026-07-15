import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const certificates = [
  {
    title: "Java Full Stack Development Internship",
    organization: "Novitech R&D",
    year: "2025",
    link: "https://drive.google.com/file/d/1hydk2ajTy-zIWJqPlObvx57pVJ1xY-2r/view?usp=sharing",
  },
  // {
  //   title: "IBM SkillsBuild Cyber Security Internship",
  //   organization: "IBM SkillsBuild",
  //   year: "2025",
  //   link: "#",
  // },
  {
    title:"DataBase Management System",
    organization:"Infosys Springboard",
    year: "2024",
    link:"https://drive.google.com/file/d/1XeMiwyAS9aqv8c7SEFdl066bRw2xL2aR/view?usp=sharing"
  },
  {
    title: "NPTEL Cloud Computing",
    organization: "NPTEL",
    year: "2025",
    link: "https://drive.google.com/file/d/1MPEE_pYtxLPTk_hCCu-bbjkc4opa0KMG/view?usp=sharing",
  },
  // {
  //   title: "IBM SQL Certification",
  //   organization: "IBM",
  //   year: "2025",
  //   link: "#",
  // },
];

function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-slate-900 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-4">
          Certifications
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Certifications and internships that have strengthened my technical knowledge.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((certificate) => (
            <div
              key={certificate.title}
              className="bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 transition duration-300"
            >
              <FaCertificate className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-2xl font-bold">
                {certificate.title}
              </h3>

              <p className="text-gray-400 mt-2">
                {certificate.organization}
              </p>

              <p className="text-gray-500 mt-1">
                {certificate.year}
              </p>

              <a
                href={certificate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg transition"
              >
                <FaExternalLinkAlt />
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Certificates;