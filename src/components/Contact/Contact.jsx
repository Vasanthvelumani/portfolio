import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-800 text-white py-24 px-8 md:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-4">
          Contact Me
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Feel free to contact me for job opportunities, internships, or collaboration.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}

          <div className="space-y-8">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <span>vasanthvelu0927@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400 text-2xl" />
              <span>+91 8610418055</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>

            <div className="flex gap-5 pt-6">

              <a
                href="https://www.linkedin.com/in/vasanthv9/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="text-4xl hover:text-cyan-400 transition" />
              </a>

              <a
                href="https://github.com/Vasanthvelumani"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="text-4xl hover:text-cyan-400 transition" />
              </a>

            </div>

          </div>

          {/* Contact Form */}

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg bg-slate-900 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg bg-slate-900 outline-none"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full p-4 rounded-lg bg-slate-900 outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </motion.div>
    </section>
  );
}

export default Contact;