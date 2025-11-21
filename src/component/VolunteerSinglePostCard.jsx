import React from "react";
import { motion } from "framer-motion";
import { MdLocationOn, MdPeople, MdDateRange } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const VolunteerSinglePostCard = ({ post }) => {
  const {
    _id,
    thumbnail,
    title,
    description,
    location,
    volunteersNeeded,
    deadline,
    organizer,
    category,
  } = post;

  // Map category to a pleasing gradient or color for the badge
  const badgeBackgroundMap = {
    Healthcare: "linear-gradient(90deg,#F97316,#EF4444)",
    Education: "linear-gradient(90deg,#60A5FA,#06B6D4)",
    "Social Service": "linear-gradient(90deg,#34D399,#10B981)",
    "Animal Welfare": "linear-gradient(90deg,#F472B6,#FB7185)",
    Default: "var(--badge-gradient)",
  };

  const badgeBg = badgeBackgroundMap[category] || badgeBackgroundMap.Default;
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
      }}
      whileHover={{ translateY: -6, boxShadow: "0 18px 40px rgba(2,6,23,0.12)" }}
      className="card lg:card-side glass-pro rounded-3xl overflow-hidden md:h-[420px] group"
    >
      {/* image badge overlay — colored per category */}
      <span
        className="absolute top-4 left-4 meta-badge z-10"
        style={{ background: badgeBg }}
        aria-label={`category ${category}`}
      >
        {category}
      </span>
      <figure className="lg:w-1/2 w-full relative overflow-hidden h-64 lg:h-full">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-60 lg:opacity-30 transition-opacity duration-300"></div>
      </figure>

      {/* Content */}
      <div className="card-body p-6 flex flex-col justify-between lg:w-1/2">

        <div>
          {/* Title */}
          <h2 className="text-2xl font-bold leading-tight mb-2 text-base-content group-hover:text-green-500 transition-colors">
            {title}
          </h2>

          {/* Description */}
          <p className="text-base-content/70 text-sm mb-4 line-clamp-3">
            {description}
          </p>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 gap-3 text-sm text-base-content/80">
          {/* Location */}
          <div className="flex items-center gap-2">
            <MdLocationOn size={18} className="text-blue-400" />
            <span className="font-medium">{location}</span>
          </div>

          {/* Volunteers Needed */}
          <div className="flex items-center gap-2 font-medium">
            <MdPeople size={18} className="text-green-500" />
            <span>{volunteersNeeded} needed</span>
          </div>

          {/* Deadline */}
          <div className="flex items-center gap-2">
            <MdDateRange size={18} className="text-red-400" />
            <span className="font-medium">
              {new Date(deadline).toLocaleDateString()}
            </span>
          </div>

          {/* Organizer */}
          <div className="flex items-center gap-3 mt-2 pt-3 border-t border-base-content/10">
            <FaUserCircle size={24} className="text-purple-500" />
            <div className="flex flex-col">
              <span className="font-semibold text-xs uppercase tracking-wide text-base-content/50">Organizer</span>
              <span className="font-medium text-sm">{organizer?.name}</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="card-actions justify-end mt-4 flex gap-3">
          <Link
            to={`/volunteer-post-details/${_id}`}
            className="btn btn-sm rounded-full px-6 bg-linear-to-r from-green-400 to-teal-400 text-white border-none hover:shadow-lg hover:scale-105 transition-all"
          >
            View Details
          </Link>

          <Link
            to={`/be-a-volunteer/${_id}`}
            className="btn btn-sm rounded-full btn-outline border-green-500 text-green-600 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all"
          >
            Volunteer
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default VolunteerSinglePostCard;
