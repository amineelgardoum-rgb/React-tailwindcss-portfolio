import { useEffect, useRef } from "react";

export const RevealOnScroll = ({ children, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight - 24 && bounds.bottom > 0) return;

    element.dataset.reveal = "waiting";

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.reveal = "shown";
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return <div ref={ref} className={`scroll-reveal ${className}`}>{children}</div>;
};
