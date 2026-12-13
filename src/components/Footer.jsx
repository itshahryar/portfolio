import React from 'react';
import { FaInstagram, FaFacebook, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import logo from "../assets/logo2.png";

const socialLinks = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-shahryar-amjad-270185364/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/itshahryar",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/its._shahryar",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    href: "https://www.facebook.com/share/1Ao4ESuB99/",
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.07] mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left: brand + tagline */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <img src={logo} alt="logo" className="w-7 h-7 object-contain" />
              <span className="text-white text-sm font-bold">Shahryar Amjad</span>
            </div>
            <p className="text-white/30 text-[12px] max-w-xs leading-relaxed">
              Building software. Integrating intelligence.
            </p>
          </div>

          {/* Center: email */}
          <a
            href="mailto:shahryaramjadmos@gmail.com"
            className="flex items-center gap-2 text-white/80 hover:text-[#915EFF] text-[14px] transition-colors duration-200"
          >
            <FaEnvelope className="text-[#915EFF] text-base" />
            shahryaramjadmos@gmail.com
          </a>

          {/* Right: social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.07] hover:border-[#915EFF]/50 hover:text-[#915EFF] text-white/80 flex items-center justify-center transition-all duration-200"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>

        </div>



      </div>
    </footer>
  );
};

export default Footer;
