import React from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { motion } from "framer-motion";

const BackButton = ({ to, label = "Back" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) return navigate(to);
    navigate(-1);
  };

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onClick={handleClick}
      aria-label="Go back"
      className="fixed top-24 left-6 z-50 group flex items-center gap-3 px-5 py-3 rounded-full glass-ultra border border-white/10 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
    >
      <div className="p-1.5 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
        <HiOutlineArrowNarrowLeft className="w-5 h-5 text-white" />
      </div>
      <span className="hidden sm:inline-block font-semibold text-white tracking-wide text-sm">
        {label}
      </span>
    </motion.button>
  );
};

export default BackButton;
