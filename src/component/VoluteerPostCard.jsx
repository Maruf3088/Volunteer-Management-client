import axios from "axios";
import React, { useEffect, useState } from "react";
import VolunteerSinglePostCard from "./VolunteerSinglePostCard";
import Animated from "./Animated";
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
    <Animated className="container mx-auto py-5">
      <div className="text-center mb-6">
        <span className="meta-badge small inline-block mb-3">Featured</span>
        <h1 className="premium-title mb-2">Join Hands, Change Lives</h1>
        <div
          className="mx-auto mt-3 mb-4 w-28 h-1 rounded-full"
          style={{
            background:
              "linear-gradient(90deg,var(--accent-end),var(--accent-start))",
          }}
        />
        <p className="premium-subtitle max-w-2xl mx-auto">
          Browse volunteer needs and be part of meaningful community impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 mx-3">
        {posts.map((post) => (
          <VolunteerSinglePostCard key={post._id} post={post} />
        ))}
      </div>

      <div className="w-full flex justify-center mt-8">
        <Link
          to={"/all-volunteer-post"}
          className="btn-liquid px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          See All Posts
        </Link>
      </div>
    </Animated>
  );
};

export default VoluteerPostCard;
