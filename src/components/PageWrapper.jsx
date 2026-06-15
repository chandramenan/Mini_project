import React, { useEffect, useRef } from "react";

export default function PageWrapper({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.style.opacity = "0";
      ref.current.style.transform = "translateY(20px)";
      requestAnimationFrame(() => {
        ref.current.style.transition = "opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1)";
        ref.current.style.opacity = "1";
        ref.current.style.transform = "translateY(0)";
      });
    }
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
