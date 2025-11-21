import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Slider = ({ banner, title, span, subtitle }) => {
  return (
    <div className="hero min-h-[90vh] relative overflow-hidden group">
      {/* Ken Burns Background */}
      <motion.div
        key={banner}
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: "url(" + banner + ")" }}
      />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-0"></div>

      <div className="hero-content text-neutral-content text-center relative z-10 pt-32">
        <div className="max-w-4xl">
          {/* Key forces animation reset on slide change */}
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Meta Badge */}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="meta-badge small inline-block mb-6 glass-pro px-5 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase text-green-300 border border-green-400/20 shadow-[0_0_15px_rgba(74,222,128,0.3)]"
            >
              Featured Campaign
            </motion.span>

            {/* Title with Glow */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "backOut" }}
              className="premium-title mb-8 text-5xl md:text-7xl font-black leading-tight drop-shadow-2xl"
              style={{ textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}
            >
              {title}{" "}
              <span className="relative inline-block">
                <span className="absolute inset-0 blur-lg bg-green-400/30 mix-blend-screen"></span>
                <span className="relative text-transparent bg-clip-text bg-linear-to-r from-green-300 via-emerald-400 to-teal-300 filter drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">
                  {span}
                </span>
              </span>
            </motion.h1>

            {/* Divider */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 160, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mx-auto mb-10 h-1.5 rounded-full bg-linear-to-r from-transparent via-green-400 to-transparent shadow-[0_0_20px_rgba(74,222,128,0.6)]"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="premium-subtitle mb-12 text-xl md:text-2xl text-gray-200 font-light max-w-3xl mx-auto leading-relaxed drop-shadow-md"
            >
              {subtitle}
            </motion.p>

            {/* Shimmer Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 15 }}
            >
              <Link
                to={"/all-volunteer-post"}
                className="relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white transition-all duration-200 bg-green-600 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 hover:bg-green-500 hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)] overflow-hidden group"
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/20 to-transparent z-10" />

                <span className="relative z-20 flex items-center gap-3">
                  Start Volunteering
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    <FaArrowRightLong />
                  </motion.span>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
