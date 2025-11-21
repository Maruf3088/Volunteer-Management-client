import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiOutlineUser,
  HiOutlineCalendar,
} from "react-icons/hi";
import { FaUsers } from "react-icons/fa";

const VolunteerPostDetails = () => {
  const [post, setPost] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerPost/${id}`
        );
        setPost(res.data);
      } catch (error) {
        toast.error(error.message);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (!post)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );

  return (
    <div className="min-h-screen pb-20">
      {/* 🔵 Hero Section */}
      <div className="relative h-[350px] md:h-[350px] w-full">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover brightness-75"
        />

        <div className="absolute inset-0 bg-black/5 bg-opacity-40"></div>

        {/* Title on banner */}
        <div className="absolute bottom-8 left-8 text-white space-y-3">
          <span className="px-4 py-1 bg-green-500 text-white rounded-full text-sm font-semibold shadow-md">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
            {post.title}
          </h1>
          <p className="text-gray-200 text-lg flex items-center gap-2">
            <HiOutlineLocationMarker className="text-xl" />
            {post.location}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-base-100 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-10 border border-base-200 glass-strong">
          {/* Description */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-2">
              About This Opportunity
            </h2>
            <p className="text-base-content/90 leading-relaxed">
              {post.description}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="p-5 rounded-xl border bg-base-200 flex items-center gap-3">
              <HiOutlineCalendar className="text-3xl text-red-500" />
              <div>
                <p className="text-sm text-base-content/70">Deadline</p>
                <p className="font-semibold">
                  {new Date(post.deadline).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl border bg-base-200 flex items-center gap-3">
              <FaUsers className="text-3xl text-blue-500" />
              <div>
                <p className="text-sm text-base-content/70">
                  Volunteers Required
                </p>
                <p className="font-semibold">{post.volunteersNeeded} People</p>
              </div>
            </div>

            <div className="p-5 rounded-xl border bg-base-200 flex items-center gap-3">
              <HiOutlineLocationMarker className="text-3xl text-green-600" />
              <div>
                <p className="text-sm text-base-content/70">Location</p>
                <p className="font-semibold">{post.location}</p>
              </div>
            </div>
          </div>

          {/* Organizer Info */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">
              Organizer Information
            </h2>
            <div className="flex items-center gap-4 p-5 bg-base-200 rounded-xl border border-base-200">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-base-200">
                <img
                  src={post.organizer?.photo}
                  alt={post.organizer?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-lg font-semibold">{post.organizer?.name}</p>
                <p className="text-sm text-base-content/80">
                  {post.organizer?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-10">
            <Link
              to={`/be-a-volunteer/${id}`}
              className="btn btn-success btn-lg w-full md:w-auto px-10 text-lg shadow-md hover:scale-105 transition-all rounded-full"
            >
              Be a Volunteer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerPostDetails;
