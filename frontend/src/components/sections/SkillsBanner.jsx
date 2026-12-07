import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { skills } from "../../data/about/AboutSkills";
import { RevealOnScroll } from "../ui/RevealOnScroll";

const groups = [
  { key: "data", name: "Data Engineering" },
  { key: "ai", name: "AI & Machine Learning" },
  { key: "web", name: "Languages & Web" },
  { key: "platform", name: "Platforms & Tools" },
].map((group) => ({
  ...group,
  items: skills.filter((skill) => skill.category === group.key),
}));

export const SkillsBanner = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="landing-section section-frame" aria-labelledby="skills-title" tabIndex={-1}>
      <RevealOnScroll>
        <div className="section-heading skills-heading">
          <h2 id="skills-title">Skills &amp; tools<span>.</span></h2>
          <div className="skills-heading-side">
            <p className="skill-hint-pointer"><span className="skill-hint-motion">Hover to pause. </span>Focus a logo to see its colors.</p>
            <p className="skill-hint-touch">Tap a logo to open its docs.</p>
            <button
              className="skills-pause"
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              <span>{paused ? "Play" : "Pause"}</span>
              <span className="sr-only"> skills marquee</span>
            </button>
          </div>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <div className={`skills-marquee${paused ? " is-paused" : ""}`}>
          {groups.map((group, index) => (
            <SkillRail group={group} reverse={index % 2 === 1} key={group.key} />
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
};

function SkillRail({ group, reverse }) {
  return (
    <div className={`skill-rail${reverse ? " is-reverse" : ""}`}>
      <div className="skill-rail-head">
        <h3>{group.name}</h3>
        <span aria-hidden="true">{String(group.items.length).padStart(2, "0")}</span>
      </div>
      <div className="skill-rail-viewport">
        <div
          className="skill-rail-track"
          style={{ "--marquee-duration": `${group.items.length * 3.4}s` }}
        >
          <SkillStrip group={group} />
          <SkillStrip group={group} clone />
        </div>
      </div>
    </div>
  );
}

function SkillStrip({ group, clone = false }) {
  return (
    <ul className="skill-strip" aria-hidden={clone || undefined}>
      {group.items.map(({ name, icon, href }) => (
        <li key={icon}>
          <a
            className="skill-chip"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={clone ? -1 : undefined}
          >
            <span className="skill-mark" aria-hidden="true">
              {icon === "redpanda" ? (
                <img src="/icons/redpanda.png" alt="" width="28" height="28" />
              ) : (
                <svg focusable="false"><use href={`/icons/technologies.svg#${icon}`} /></svg>
              )}
            </span>
            {name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
