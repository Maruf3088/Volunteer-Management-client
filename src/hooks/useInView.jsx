import { useEffect, useRef, useState } from "react";

const useInView = (options = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (options.once) obs.disconnect();
          } else if (!options.once) {
            setInView(false);
          }
        });
      },
      { threshold: options.threshold ?? 0.2 }
    );

    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref.current]);

  return [ref, inView];
};

export default useInView;
