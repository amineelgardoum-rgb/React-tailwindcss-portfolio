import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { aboutInfo } from "../../data/about/AboutInfo";
import { RevealOnScroll } from "./RevealOnScroll";
import { useViewportMotion } from "./useViewportMotion";

const cycleDelay = 4600;

const CertificateCarousel = ({ certificates }) => {
  const count = certificates.length;
  const copies = count > 1 ? 5 : 1;
  const middle = Math.floor(copies / 2) * count;
  const [cursor, setCursor] = useState({ position: middle, snap: false });
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [stageRef, inView] = useViewportMotion();
  const index = cursor.position % count;
  const playing = count > 1 && inView && !focused && !hovered;
  const current = certificates[index];

  const shift = useCallback((direction) => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCursor(({ position }) => {
      const destination = Math.max(1, Math.min(copies * count - 2, position + direction));
      return { position: instant ? middle + destination % count : destination, snap: instant };
    });
  }, [copies, count, middle]);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => shift(1), cycleDelay);
    return () => window.clearInterval(timer);
  }, [playing, shift]);

  function handleKeyDown(event) {
    if (count < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    shift(event.key === "ArrowLeft" ? -1 : 1);
  }

  function pauseOnHover(event) {
    if (event.pointerType === "mouse") setHovered(true);
  }

  function settlePosition(event) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;

    // Equivalent copies let the track reset offscreen without reversing direction.
    setCursor((previous) => {
      const position = middle + previous.position % count;
      return position === previous.position ? previous : { position, snap: true };
    });
  }

  if (!current) return null;

  return (
    <div
      className="certificate-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-labelledby="certificates-title"
      onKeyDown={handleKeyDown}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
      onPointerEnter={pauseOnHover}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        ref={stageRef}
        className="certificate-stage"
        aria-hidden="true"
        data-active={inView}
      >
        <div
          className="certificate-track"
          data-snap={cursor.snap}
          style={{ "--certificate-position": cursor.position }}
          onTransitionEnd={settlePosition}
        >
          {Array.from({ length: copies }, (_, copy) => certificates.map((certificate, offset) => {
            const position = copy * count + offset;
            const active = position === cursor.position;
            return (
              <div key={`${copy}-${certificate.role}`} className="certificate-slide" data-placement={active ? "current" : "preview"}>
                <img src={certificate.image} alt="" loading={active ? "eager" : "lazy"} decoding="async" />
              </div>
            );
          }))}
        </div>
      </div>

      <div className="certificate-meta">
        {count > 1 && (
          <div className="certificate-controls" role="group" aria-label="Certificate controls">
            <button className="icon-button" type="button" aria-label="Previous certificate" onClick={() => shift(-1)}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span className="certificate-count" aria-hidden="true">
              {index + 1} / {count}
            </span>
            <button className="icon-button" type="button" aria-label="Next certificate" onClick={() => shift(1)}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="certificate-caption">
          <div aria-live={playing ? "off" : "polite"}>
            <h3>{current.role}</h3>
            <p>{current.issuer}</p>
          </div>
          <a className="text-link" href={current.link} target="_blank" rel="noopener noreferrer">
            View certificate <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const Certificates = () => (
  <section id="certifications" className="landing-section section-frame" aria-labelledby="certificates-title" tabIndex={-1}>
    <RevealOnScroll>
      <div className="section-heading">
        <h2 id="certificates-title">Certifications<span>.</span></h2>
        <p>Verified course credentials from DataCamp and MongoDB.</p>
      </div>
    </RevealOnScroll>
    <RevealOnScroll><CertificateCarousel certificates={aboutInfo.certification} /></RevealOnScroll>
  </section>
);
