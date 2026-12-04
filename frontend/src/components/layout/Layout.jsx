import { useEffect } from "react";
import { Navbar } from "./Navbar";

export const Layout = ({ children }) => {
  useEffect(() => {
    const initialSection = document.getElementById(window.location.hash.slice(1));
    initialSection?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="site-layout">
      <div className="ambient-background" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-wrap landing-page" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
};
