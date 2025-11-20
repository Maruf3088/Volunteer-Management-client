import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Slider = ({ banner, title, span, subtitle }) => {
  return (
    <div
      className="hero min-h-[65vh]"
      style={{
        backgroundImage: "url(" + banner + ")",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-2xl">
          <h1 className="mb-5 text-2xl md:text-4xl font-bold">
            {title} <span className="text-green-400">{span}</span>
          </h1>
          <p className="mb-5">{subtitle}</p>
          <Link to={"/all-volunteer-post"} className="btn bg-green-400 text-white border-none shadow-none">
            Start Volunteering <FaArrowRightLong className="mt-[3px]" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Slider;
