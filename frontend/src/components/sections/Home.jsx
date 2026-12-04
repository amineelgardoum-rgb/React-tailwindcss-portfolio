import { ArrowDown, ArrowRight } from "lucide-react";

export const Home = () => (
  <section id="home" className="landing-section hero" aria-labelledby="home-title" tabIndex={-1}>
    <div className="hero-panel">
      <div className="hero-copy">
        <h1 id="home-title">
          <span>Data &amp; AI</span>{" "}
          <span>Engineering<span className="hero-period">.</span></span>
        </h1>
        <p className="hero-role">Amine El Gardoum <span aria-hidden="true">/</span> Engineering student</p>
        <p className="hero-description">
          Building robust data pipelines and intelligent systems that turn raw data into actionable insights.
        </p>
        <a className="text-link" href="#contact">
          Let&apos;s talk <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="hero-portrait">
        <img src="/images/amine.png" alt="Amine El Gardoum" width="1024" height="1024" fetchPriority="high" />
      </div>
    </div>
    <div className="hero-foot">
      <a className="scroll-cue" href="#projects">
        Scroll to projects <span className="scroll-cue-icon"><ArrowDown size={21} aria-hidden="true" /></span>
      </a>
    </div>
  </section>
);
