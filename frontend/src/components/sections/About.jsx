import { ArrowRight } from "lucide-react";
import { aboutInfo } from "../../data/about/AboutInfo";
import { InfoSection } from "./InfoSection";
import { RevealOnScroll } from "../ui/RevealOnScroll";

export const About = () => (
  <section id="about" className="landing-section section-frame" aria-labelledby="about-title" tabIndex={-1}>
    <div className="about-grid">
      <RevealOnScroll className="about-intro">
        <h2 id="about-title">About me<span>.</span></h2>
        <p className="about-lead">
          I’m a second-year AI and Data Engineering student at ENSAH. My studies have taken me from writing
          foundational code to building robust data pipelines and integrating data with AI. I’m looking
          for opportunities to apply those skills to real-world challenges.
        </p>
        <a className="text-link" href="#contact">
          Let&apos;s work together <ArrowRight size={17} aria-hidden="true" />
        </a>
      </RevealOnScroll>
      <div className="about-history">
        <RevealOnScroll><InfoSection title="Education" items={aboutInfo.education} /></RevealOnScroll>
        <RevealOnScroll><InfoSection title="Experience" items={aboutInfo.experience} /></RevealOnScroll>
      </div>
    </div>
  </section>
);
