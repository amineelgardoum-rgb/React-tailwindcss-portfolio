import { aboutInfo } from "../../data/about/AboutInfo";
import { InfoSection } from "./InfoSection";
import { RevealOnScroll } from "../ui/RevealOnScroll";

export const About = () => (
  <section id="about" className="landing-section" aria-labelledby="about-title" tabIndex={-1}>
    <RevealOnScroll>
      <div className="section-heading about-heading">
        <h2 id="about-title">About me<span>.</span></h2>
        <p>
          I’m a second-year AI and Data Engineering student at ENSAH. My studies have taken me from writing
          foundational code to building robust data pipelines and integrating data with AI. I’m looking
          for opportunities to apply those skills to real-world challenges.
        </p>
      </div>
    </RevealOnScroll>
    <div className="about-history">
      <RevealOnScroll><InfoSection title="Education" items={aboutInfo.education} /></RevealOnScroll>
      <RevealOnScroll><InfoSection title="Experience" items={aboutInfo.experience} /></RevealOnScroll>
    </div>
  </section>
);
