// useIsMobile.js (or use-mobile.jsx, based on your file structure)

import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  // Remove the type annotation <boolean | undefined>
  const [isMobile, setIsMobile] = React.useState(undefined); 

  React.useEffect(() => {
    // Note: The media query logic remains the same (MOBILE_BREAKPOINT - 1 for max-width)
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    
    // The onChange function no longer needs type annotations for parameters
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    mql.addEventListener("change", onChange);
    
    // Initial state set
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);

    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Use double negation (!!) to ensure the return value is a boolean (true or false)
  return !!isMobile; 
}