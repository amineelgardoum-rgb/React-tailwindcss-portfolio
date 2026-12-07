import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const profiles = [
  { name: "GitHub", icon: <FaGithub size={19} aria-hidden="true" />, href: "https://github.com/amineelgardoum-rgb" },
  { name: "LinkedIn", icon: <FaLinkedin size={19} aria-hidden="true" />, href: "https://www.linkedin.com/in/amine-el-gardoum-491a82333" },
  { name: "X (Twitter)", icon: <BsTwitterX size={19} aria-hidden="true" />, href: "https://x.com/AMINE44467019" },
];

export const Footer = () => (
  <footer className="contact-footer">
    <p className="footer-label">Elsewhere</p>
    <ul className="contact-profiles" aria-label="Social profiles">
      {profiles.map(({ name, icon, href }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {icon}
            {name}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </footer>
);
