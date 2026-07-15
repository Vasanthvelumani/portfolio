import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { name: "Home", href: "home" },
    { name: "About", href: "about" },
    { name: "Skills", href: "skills" },
    { name: "Experience", href: "experience" },
    { name: "Projects", href: "projects" },
    { name: "Education", href: "education" },
    { name: "Certificates", href: "certificates" },
    { name: "Contact", href: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const top = window.scrollY;
        const offset = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md shadow-lg z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          Vasanth<span className="text-white">.</span>
        </h1>

        {/* Desktop Menu */}

        <ul className="hidden md:flex gap-8">

          {navLinks.map((link) => (

            <li key={link.name}>

              <a
                href={`#${link.href}`}
                className={`transition duration-300 ${
                  active === link.href
                    ? "text-cyan-400 font-bold"
                    : "text-white hover:text-cyan-400"
                }`}
              >
                {link.name}
              </a>

            </li>

          ))}

        </ul>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg text-white"
        >
          Resume
        </a>

        {/* Mobile */}

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      {isOpen && (

        <div className="md:hidden bg-slate-800 px-6 pb-4">

          {navLinks.map((link) => (

            <a
              key={link.name}
              href={`#${link.href}`}
              onClick={() => setIsOpen(false)}
              className={`block py-3 ${
                active === link.href
                  ? "text-cyan-400 font-bold"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              {link.name}
            </a>

          ))}

          <a
            href="/resume.pdf"
            className="block mt-4 bg-cyan-500 text-center py-2 rounded-lg"
          >
            Resume
          </a>

        </div>

      )}

    </nav>
  );
}

export default Navbar;