import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../context/useTheme";
import { BrandMark } from "../ui/BrandMark";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

function NavigationLinks({ current, onClick }) {
  return links.map(({ href, label }) => (
    <a key={href} href={href} aria-current={current === href ? "location" : undefined} onClick={onClick}>{label}</a>
  ));
}

function ResumeLink({ onClick }) {
  return (
    <a className="outline-button resume-link" href="/docs/amine_cv.pdf" download onClick={onClick}>
      Résumé <ArrowDownToLine size={15} aria-hidden="true" />
    </a>
  );
}

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState("#home");
  const header = useRef(null);
  const menuButton = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = links.map(({ href }) => document.getElementById(href.slice(1)));
    let frame;
    function update() {
      const readingLine = header.current.offsetHeight + window.innerHeight * .2;
      const section = sections.findLast((element) => element && element.getBoundingClientRect().top <= readingLine);
      setCurrent(section ? `#${section.id}` : "#home");
      frame = undefined;
    }
    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header ref={header} className="site-header" onKeyDown={handleKeyDown}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="site-wrap header-inner">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Amine El Gardoum — home">
          <BrandMark />
          <span className="wordmark-name">
            <span className="wordmark-text">Amine El Gardoum</span>
            <span className="wordmark-dot" aria-hidden="true">.</span>
          </span>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          <NavigationLinks current={current} />
        </nav>
        <div className="header-actions">
          <a className="icon-button back-to-top" href="#home" aria-label="Back to top" title="Back to top" hidden={current === "#home"} onClick={closeMenu}>
            <ArrowUp size={19} aria-hidden="true" />
          </a>
          <ResumeLink />
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            ref={menuButton}
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="site-wrap mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
        <NavigationLinks current={current} onClick={closeMenu} />
        <ResumeLink onClick={closeMenu} />
      </nav>
    </header>
  );
};
