import React from "react";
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
    <div className="py-6 container mx-auto">
      <h3 className="text-2xl font-bold text-center text-green-600 mb-4">
        Our Trusted Partners
      </h3>

      <Marquee speed={50} pauseOnHover={true} gradient={false}>
        {icons.concat(icons).map((icon, index) => (
          <div
            key={index}
            className="mx-10 flex items-center justify-center group"
          >
            <img
              src={icon}
              alt="brand logo"
              className="
                w-24 h-24 
                transition-all duration-300 
                group-hover:text-green-400
                
                group-hover:invert 
                group-hover:sepia 
                
                group-hover:saturate-200
              "
            />
          </div>
        ))}
      </Marquee>

      <div className="divider text-green-500 font-semibold mt-6">WELCOME</div>
    </div>
  );
};

export default MyMarquee;
