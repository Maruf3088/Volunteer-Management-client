import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrolTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // smooth scroll to top on route change
    if ("scrollBehavior" in document.documentElement.style) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

export default ScrolTop;
