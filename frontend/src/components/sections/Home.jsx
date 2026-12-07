import { ArrowDown, ArrowUpRight } from "lucide-react";

const coreTools = ["Kafka", "Airflow", "dbt", "PyTorch", "Azure"];

export const Home = () => (
  <section id="home" className="landing-section hero" aria-labelledby="home-title" tabIndex={-1}>
    <div className="hero-panel">
      <div className="hero-copy">
        <h1 id="home-title">
          <span>Data &amp; AI</span>
          <span className="hero-title-accent">Engineering<span className="hero-period">.</span></span>
        </h1>
        <p className="hero-role">
          Amine El Gardoum <span aria-hidden="true">/</span> AI &amp; Data Engineering student at ENSAH
        </p>
        <p className="hero-description">
          Building streaming lakehouses, RAG systems, and the pipelines that turn raw data into working systems.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">
            View projects <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button--ghost" href="#contact">
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <picture>
          <source srcSet="/images/amine.webp" type="image/webp" />
          <img src="/images/amine.png" alt="Amine El Gardoum" width="1024" height="1024" fetchPriority="high" />
        </picture>
        <div className="portrait-caption">
          <span className="status-dot" aria-hidden="true" />
          <span>Open to opportunities</span>
          <span className="portrait-location">ENSAH</span>
        </div>
      </div>
    </div>
    <div className="hero-foot">
      <a className="scroll-cue" href="#projects">
        Scroll to projects <span className="scroll-cue-icon"><ArrowDown size={18} aria-hidden="true" /></span>
      </a>
      <ul className="hero-tools" aria-label="Core tools">
        {coreTools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
    </div>
  </section>
);
