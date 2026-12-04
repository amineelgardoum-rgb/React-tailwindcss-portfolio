import { ArrowUpRight, Mail } from "lucide-react";
import { Footer } from "../layout/Footer";
import { RevealOnScroll } from "../ui/RevealOnScroll";

export const Contact = () => (
  <section id="contact" className="landing-section" aria-labelledby="contact-title" tabIndex={-1}>
    <RevealOnScroll className="contact-reveal">
      <div className="contact-panel">
        <h2 id="contact-title">Let&apos;s talk<span>.</span></h2>
        <a className="contact-email" href="mailto:elgardoumamine@gmail.com">
          <Mail size={21} aria-hidden="true" />
          <span>elgardoumamine@<wbr />gmail.com</span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
    </RevealOnScroll>
    <RevealOnScroll><Footer /></RevealOnScroll>
  </section>
);
