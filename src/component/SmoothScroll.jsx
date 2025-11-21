import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const SmoothScroll = ({ children }) => {
    // 1. Scroll Progress Setup
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.1,
        stiffness: 100,
        damping: 20,
        restDelta: 0.001,
    });

    // 2. Virtual Scroll Setup (The "Momentum" Effect)
    const contentRef = useRef(null);
    const [contentHeight, setContentHeight] = useState(0);
    const [windowHeight, setWindowHeight] = useState(0);

    // Sync height on resize
    useEffect(() => {
        const handleResize = () => {
            if (contentRef.current) {
                setContentHeight(contentRef.current.scrollHeight);
            }
            setWindowHeight(window.innerHeight);
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        // Re-measure when children change (e.g. route change)
        const observer = new ResizeObserver(handleResize);
        if (contentRef.current) observer.observe(contentRef.current);

        return () => {
            window.removeEventListener("resize", handleResize);
            observer.disconnect();
        };
    }, [children]);

    // Intercept native scroll
    const { scrollY } = useScroll();
    const smoothY = useSpring(scrollY, {
        mass: 0.1,
        stiffness: 100,
        damping: 20,
        restDelta: 0.001,
    });

    // Translate the content up based on smooth scroll value
    const y = useTransform(smoothY, (value) => {
        return -value;
    });

    return (
        <>
            {/* 
        1. The "Phantom" Body 
        This div gives the browser the correct scroll height so the native scrollbar works.
      */}
            <div style={{ height: contentHeight }} />

            {/* 
        2. The Fixed Content Container 
        This is what actually moves. It's fixed to the top and translated up.
      */}
            <motion.div
                ref={contentRef}
                style={{ y }}
                className="fixed top-0 left-0 w-full overflow-hidden flex flex-col"
            >
                {children}
            </motion.div>
        </>
    );
};

export default SmoothScroll;
