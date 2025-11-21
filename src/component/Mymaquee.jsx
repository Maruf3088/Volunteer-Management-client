import React from "react";
import Animated from "./Animated";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import sony from "../assets/sony.svg";
import acer from "../assets/acer.svg";
import assus from "../assets/assus.svg";
import casio from "../assets/casio.svg";
import dell from "../assets/dell.svg";
import nokia from "../assets/nokia.svg";
import vaio from "../assets/vaio.svg";
import panasonic from "../assets/panasonic.svg";

const icons = [sony, acer, nokia, assus, dell, vaio, casio, panasonic];

const MyMarquee = () => {
  return (
    <Animated className="py-20 container mx-auto px-4 max-w-full overflow-hidden">

      <div className="text-center mb-12">
        <span className="meta-badge mb-4">Trusted By Industry Leaders</span>
        <h3 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-green-400 to-teal-400 bg-clip-text text-transparent mb-3">
          Our Partners
        </h3>
        <p className="text-base-content/60 max-w-2xl mx-auto text-lg">
          Collaborating with world-class organizations to drive meaningful change.
        </p>
      </div>

      <div className="relative w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee speed={40} pauseOnHover={true} gradient={false} className="py-4">
          {icons.concat(icons).map((icon, index) => (
            <motion.div
              key={index}
              className="mx-8 md:mx-16 flex items-center justify-center group opacity-50 hover:opacity-100 transition-opacity duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <img
                src={icon}
                alt="brand logo"
                className="w-24 h-24 md:w-32 md:h-32 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          ))}
        </Marquee>
      </div>
    </Animated>
  );
};

export default MyMarquee;
