import React from "react";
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

  return (
    <div className="card lg:card-side bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl border border-gray-200 overflow-hidden h-[700px] md:h-96">

      {/* Image */}
      <figure className="lg:w-1/2 w-full h-full">
        <img
          src={thumbnail}
          alt={title}
          className=" h-full w-full object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body p-6 flex flex-col justify-between lg:w-1/2">

        {/* Category */}
        <span className="badge bg-green-100 text-green-700 px-3 py-2 rounded-md w-max text-sm font-semibold">
          {category}
        </span>

        {/* Title */}
        <h2 className="text-2xl font-bold leading-tight mt-2">{title}</h2>

        {/* Description */}
        <p className="text-gray-600 text-sm">
          {description.length > 70 ? description.substring(0, 70) + "..." : description}
        </p>

        {/* Info Section */}
        <div className="grid grid-cols-1 gap-3 mt-4 text-gray-700 text-sm">

          {/* Location */}
          <div className="flex items-center gap-2">
            <MdLocationOn size={20} className="text-blue-500" />
            <span className="font-medium">Location:</span> {location}
          </div>

          {/* Volunteers Needed */}
          <div className="flex items-center gap-2 font-medium">
            <MdPeople size={20} className="text-green-600" />
            <span>Volunteers Needed:</span> {volunteersNeeded}
          </div>

          {/* Deadline */}
          <div className="flex items-center gap-2">
            <MdDateRange size={20} className="text-red-500" />
            <span className="font-medium">Deadline:</span>
            {new Date(deadline).toLocaleDateString()}
          </div>

          {/* Organizer */}
          <div className="flex items-center gap-2">
            <FaUserCircle size={20} className="text-purple-600" />
            <span className="font-medium">Organizer:</span> {organizer?.name}
          </div>
        </div>

        {/* Buttons */}
        <div className="card-actions justify-end mt-4 flex gap-3">
          <Link
            to={`/volunteer-post-details/${_id}`}
            className="btn bg-green-500 hover:bg-green-600 text-white btn-sm rounded-lg"
          >
            View Details
          </Link>

          <Link
            to={`/be-a-volunteer/${_id}`}
            className="btn btn-outline btn-sm rounded-lg"
          >
            Be a Volunteer
          </Link>
        </div>

      </div>
    </div>
  );
};

export default VolunteerSinglePostCard;
