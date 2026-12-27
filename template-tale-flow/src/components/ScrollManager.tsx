import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Starts each new page at the top, or at the linked section when the URL has a #hash. */
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
};
