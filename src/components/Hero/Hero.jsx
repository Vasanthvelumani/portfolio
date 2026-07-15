import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import profile from "../../assets/Images/Profile.jpg";
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 text-white flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 pt-24"
    >
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2"
      >
        <h3 className="text-xl md:text-2xl mb-2">
          👋 Hello, I'm
        </h3>

        <h1 className="text-5xl md:text-7xl font-bold text-cyan-400 mb-4">
          Vasanth
        </h1>

        <TypeAnimation
          sequence={[
            "Java Full Stack Developer",
            2000,
            "React Developer",
            2000,
            "Software Engineer",
            2000,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="text-2xl md:text-4xl font-semibold"
        />

        <p className="text-gray-300 mt-6 text-lg leading-8">
          Aspiring Computer Science Engineer with 6 months of Java Full Stack
          internship experience. Passionate about developing scalable web
          applications using Java, React, SQL, MySQL, HTML, CSS and
          JavaScript.
        </p>

        <div className="mt-10 flex flex-wrap gap-5">

          <a
            href="/resume.pdf"
            className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-3 rounded-lg font-semibold"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="border border-cyan-500 hover:bg-cyan-500 transition px-8 py-3 rounded-lg font-semibold"
          >
            Contact Me
          </a>

        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 flex justify-center mb-10 md:mb-0"
      >
        <img
  src={profile}
  alt="Vasanth"
  className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-cyan-500 shadow-2xl"
/>
      </motion.div>
    </section>
  );
}

export default Hero;