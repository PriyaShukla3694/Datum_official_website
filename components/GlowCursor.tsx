import React, { useEffect, useState } from "react";

const GlowCursor = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkTheme();

    // observe theme change
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="fixed w-40 h-40 rounded-full pointer-events-none
      blur-3xl -z-10 transition-colors duration-150 will-change-transform"
      style={{
        left: "var(--mouse-x, 0)",
        top: "var(--mouse-y, 0)",
        transform: "translate(-80px, -80px)",
        background: isDark
          ? "rgba(99,102,241,0.2)"
          : "rgba(79,70,229,0.15)"
      }}
    />
  );
};

export default GlowCursor;