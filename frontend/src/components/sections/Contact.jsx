import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { Footer } from "../layout/Footer";
import { BrandMark } from "../ui/BrandMark";
import { RevealOnScroll } from "../ui/RevealOnScroll";

export const Contact = () => (
  <section id="contact" className="landing-section" aria-labelledby="contact-title" tabIndex={-1}>
    <RevealOnScroll className="contact-reveal">
      <div className="contact-panel">
        <div className="contact-copy">
          <h2 id="contact-title">Let&apos;s talk<span>.</span></h2>
          <p>Open to opportunities, collaborations, and good data problems.</p>
          <a className="contact-email" href="mailto:elgardoumamine@gmail.com">
            <Mail size={21} aria-hidden="true" />
            <span>elgardoumamine@<wbr />gmail.com</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-side">
          <Footer />
        </div>
      </div>
    </RevealOnScroll>
    <RevealOnScroll>
      <div className="site-footer">
        <a className="site-footer-brand" href="#home" aria-label="Amine El Gardoum — back to top">
          <BrandMark size={32} />
          <span className="site-footer-lockup">
            <span className="site-footer-name">
              Amine El Gardoum<span className="wordmark-dot" aria-hidden="true">.</span>
            </span>
            <span className="site-footer-role">Data &amp; AI Engineering</span>
          </span>
        </a>
        <p className="site-footer-meta">© {new Date().getFullYear()} · Built with React</p>
        <a className="site-footer-top" href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </RevealOnScroll>
  </section>
);
