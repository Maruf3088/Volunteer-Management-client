import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navber from "../component/Navber";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../component/Footer";
import Loading from "../component/Loading";
import ScrolTop from "../component/ScrolTop";
import BackButton from "../component/BackButton";
import SmoothScroll from "../component/SmoothScroll";

const MainLayout = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // show a small loading overlay on route changes to make transitions feel smooth
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div className="page-start-top min-h-screen">
      <Navber />
      <SmoothScroll>
        <ScrolTop></ScrolTop>
        {loading && <Loading />}
        {/* hide back button on homepage */}
        {!(location.pathname === "/" || location.pathname === "/home") && (
          <BackButton />
        )}

        {/* Page Transition Wrapper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
        <Footer />
      </SmoothScroll>
    </div>
  );
};

export default MainLayout;
