import { useEffect, useRef } from "react";
import { Navbar } from "./Navbar";

export const Layout = ({ children }) => {
  const glowRef = useRef(null);

  useEffect(() => {
    const initialSection = document.getElementById(window.location.hash.slice(1));
    initialSection?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let hasPosition = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      frame = 0;
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      glow.style.setProperty("--glow-x", `${currentX}px`);
      glow.style.setProperty("--glow-y", `${currentY}px`);

      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const handleMove = (event) => {
      if (reduceMotion.matches) return;
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        hasPosition = true;
      }

      glow.classList.add("is-active");
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const hide = () => {
      glow.classList.remove("is-active");
      hasPosition = false;
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const handleOut = (event) => {
      if (!event.relatedTarget) hide();
    };

    const handleMotionPreference = () => {
      if (reduceMotion.matches) hide();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("pointerout", handleOut);
    window.addEventListener("blur", hide);
    reduceMotion.addEventListener("change", handleMotionPreference);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("pointerout", handleOut);
      window.removeEventListener("blur", hide);
      reduceMotion.removeEventListener("change", handleMotionPreference);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-layout">
      <div className="aurora" aria-hidden="true">
        <span className="aurora-layer aurora-layer--one" />
        <span className="aurora-layer aurora-layer--two" />
        <span className="aurora-layer aurora-layer--three" />
      </div>
      <span ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-wrap landing-page" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
};
