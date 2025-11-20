import axios from "axios";
import React, { useEffect, useState } from "react";
import VolunteerSinglePostCard from "./VolunteerSinglePostCard";
import { Link } from "react-router-dom";

const VoluteerPostCard = () => {
  const [posts, setposts] = useState([]);

  const fetchAllPost = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/volunteerPost`
    );

    // Sort by deadline (ascending)
    const sorted = data.sort(
      (a, b) => new Date(a.deadline) - new Date(b.deadline)
    );

    // Take only first 6 posts
    setposts(sorted.slice(0, 6));
  };

  useEffect(() => {
    fetchAllPost();
  }, []);

  if (!posts || posts.length === 0) {
    return (
      <div className="flex justify-center my-10 min-h-[75vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-5">
      <div className="text-center">
        <h1 className="text-2xl md:text-4xl font-bold mb-2">
          Join Hands, Change Lives
        </h1>
        <p className="text-gray-800">
          Browse volunteer needs and be part of meaningful community impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 mx-3">
        {posts.map((post) => (
          <VolunteerSinglePostCard key={post._id} post={post} />
        ))}
      </div>

      <div className="w-full flex justify-center mt-5">
        <Link
          to={"/all-volunteer-post"}
          className="btn bg-green-400 text-white mx-auto"
        >
          See All Posts
        </Link>
      </div>
    </div>
  );
};

export default VoluteerPostCard;
