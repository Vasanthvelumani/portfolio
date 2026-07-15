import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 border-t border-slate-700">

      <div className="max-w-7xl mx-auto px-8 text-center">

        <h2 className="text-3xl font-bold text-cyan-400">
          Vasanth
        </h2>

        <p className="text-gray-400 mt-2">
          Java Full Stack Developer
        </p>

        <div className="flex justify-center gap-8 mt-8">

          <a
            href="https://github.com/vasanthvelumani"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub size={28} />
          </a>

          <a
            href="https://linkedin.com/in/vasanth9"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin size={28} />
          </a>

          <a
            href="mailto:vasanthvelu0927@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope size={28} />
          </a>

        </div>

        <div className="mt-10 text-gray-500 text-sm">

          <p>
            © {new Date().getFullYear()} Vasanth. All Rights Reserved.
          </p>

          <p className="mt-3 flex justify-center items-center gap-2">
            Built with
            <FaHeart className="text-red-500" />
            using React & Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;