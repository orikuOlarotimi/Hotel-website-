import { useState, useEffect } from "react";

// Keep these in sync with the media queries in index.css (900px / 1100px).
// The CSS is the source of truth for layout; use this hook only if a component
// really needs to render different JSX per screen size.
function getBreakpoint(width) {
  if (width <= 900) return "mobile";
  if (width <= 1100) return "tablet";
  return "desktop";
}

export default function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState(
    getBreakpoint(window.innerWidth),
  );

  useEffect(() => {
    const handleResize = () => setBreakpoint(getBreakpoint(window.innerWidth));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return breakpoint;
}
