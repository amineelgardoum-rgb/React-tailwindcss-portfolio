import { useEffect, useRef, useState } from "react";
import { skills } from "../../data/about/AboutSkills";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { useViewportMotion } from "../ui/useViewportMotion";

const laneSize = Math.ceil(skills.length / 3);
const lanes = [skills.slice(0, laneSize), skills.slice(laneSize, laneSize * 2), skills.slice(laneSize * 2)];

function SkillLane({ items, speed, active }) {
  const lane = useRef(null);
  const original = useRef(null);
  const resumeTimer = useRef(null);
  const [pointing, setPointing] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);
  useEffect(() => {
    if (!active || pointing || focused) return;
    const scroller = lane.current;
    const list = original.current;
    let width = list.getBoundingClientRect().width;
    let position = scroller.scrollLeft;
    let previousTime;
    let frame;
    const size = new ResizeObserver(() => { width = list.getBoundingClientRect().width; });
    size.observe(list);

    // A native scroll lane keeps swipe, wheel and keyboard focus in the same coordinate space.
    function tick(time) {
      if (width && previousTime !== undefined) {
        const elapsed = Math.min(time - previousTime, 64) / 1000;
        position = (position + speed * elapsed + width) % width;
        scroller.scrollLeft = position;
      }
      previousTime = time;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
    };
  }, [active, focused, pointing, speed]);

  function finishTouch() {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPointing(false), 1100);
  }

  return (
    <div
      ref={lane}
      className="skills-lane"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setPointing(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setPointing(false); }}
      onTouchStart={() => { clearTimeout(resumeTimer.current); setPointing(true); }}
      onTouchEnd={finishTouch}
      onTouchCancel={finishTouch}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
    >
      <div className="skills-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} ref={copy ? undefined : original} aria-hidden={copy || undefined} role="list">
            {items.map(({ name, icon, href }) => (
              <li key={icon}>
                <a className="skill-chip" href={href} tabIndex={copy ? -1 : undefined} target="_blank" rel="noopener noreferrer">
                  <span className="skill-mark" aria-hidden="true">
                    {icon === "redpanda" ? <img src="/icons/redpanda.png" alt="" width="32" height="32" /> : (
                      <svg focusable="false"><use href={`/icons/technologies.svg#${icon}`} /></svg>
                    )}
                  </span>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export const SkillsBanner = () => {
  const [banner, active] = useViewportMotion();
  return (
    <section id="skills" className="landing-section" aria-labelledby="skills-title" tabIndex={-1}>
      <RevealOnScroll>
        <div className="section-heading skills-heading">
          <h2 id="skills-title">Skills &amp; tools<span>.</span></h2>
          <p className="skill-hint-pointer">Hover or focus a logo to see its colors.</p>
          <p className="skill-hint-touch">Swipe to explore the tools.</p>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <div ref={banner} className="skills-banner">
          {lanes.map((items, index) => (
            <SkillLane key={items[0].icon} items={items} active={active} speed={index === 1 ? -29 : 26} />
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
};
