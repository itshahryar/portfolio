import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo2.png";

const navLinks = [
  { label: "Home",        to: "/",               key: "Home" },
  { label: "Experience",  to: "/experience",     key: "Experience" },
  { label: "Expertise",   to: "/skills",         key: "Skills" },
  { label: "Projects",    to: "/projects",       key: "Works" },
  { label: "Credentials", to: "/certifications", key: "Certifications" },
];

const Navbar = () => {
  const [active, setActive]   = useState("");
  const [toggle, setToggle]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location  = useLocation();
  const navigate  = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = (e) => {
    e.preventDefault();
    setActive("Contact");
    setToggle(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: "contact" } });
    } else {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`w-full fixed top-0 z-20 transition-all duration-300 ${
      scrolled
        ? "bg-[#050816]/95 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/20"
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-16 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link
          to="/"
          onClick={() => { setActive(""); window.scrollTo(0, 0); }}
          className="flex items-center gap-2.5 group"
        >
          <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
          <span className="text-white text-[15px] font-bold tracking-tight hidden sm:block">
            Shahryar's Portfolio
          </span>
        </Link>

        {/* ── Desktop nav ── */}
        <ul className="hidden sm:flex items-center gap-1">
          {navLinks.map(({ label, to, key }) => (
            <li key={key}>
              <Link
                to={to}
                onClick={() => setActive(key)}
                className={`px-3 py-1.5 rounded-lg text-[15px] font-medium transition-colors duration-200 ${
                  active === key
                    ? "text-white bg-white/[0.07]"
                    : "text-white/50 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}

          {/* Contact button */}
          <li className="ml-2">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="px-3 py-1 rounded-lg text-[13px] font-semibold bg-[#915EFF] hover:bg-[#7a4de6] text-white transition-colors duration-200"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* ── Mobile hamburger ── */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setToggle(!toggle)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${toggle ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${toggle ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${toggle ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {toggle && (
        <div className="sm:hidden bg-[#0d0b1a] border-t border-white/[0.07] px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, to, key }) => (
            <Link
              key={key}
              to={to}
              onClick={() => { setActive(key); setToggle(false); }}
              className={`px-3 py-2.5 rounded-lg text-[15px] font-medium transition-colors duration-200 ${
                active === key
                  ? "text-white bg-white/[0.07]"
                  : "text-white/60 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={handleContactClick}
            className="mt-2 px-3 py-2.5 rounded-lg text-[15px] font-semibold bg-[#915EFF] hover:bg-[#7a4de6] text-white text-center transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
