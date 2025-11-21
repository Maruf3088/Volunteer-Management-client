import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import MyVolunteerReqPost from "./MyVolunteerReqPost";

/* ------------------------------------------------
   Single Card Component (Beautiful UI)
-------------------------------------------------- */
const VolunteerPostCard = ({ post, modernDelete }) => {
  return (
    <div className="bg-base-100 rounded-2xl shadow-md border border-base-200 transition duration-300 overflow-hidden group premium-card glass-strong">
      {/* Thumbnail */}
      <div className="relative w-full h-52 overflow-hidden">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-3 right-3 badge text-white  badge-success   ">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Badge above title */}
        <div className="mb-2">
          <span className="meta-badge">{post.category}</span>
        </div>

        {/* Title */}
        <h2 className="premium-title hover:opacity-95 transition">
          {post.title}
        </h2>

        {/* Description */}
        <p className="text-base-content/80 leading-relaxed">
          {post.description.slice(0, 120)}...
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <p className="flex items-center gap-2 text-base-content/85">
            <FaMapMarkerAlt className="text-indigo-600" />
            <span>{post.location}</span>
          </p>

          <p className="flex items-center gap-2 text-base-content/85">
            <FaUsers className="text-green-600" />
            <span>{post.volunteersNeeded} Volunteers</span>
          </p>

          <p className="text-base-content/85 col-span-2">
            <span className="font-medium">Deadline:</span>{" "}
            {format(new Date(post.deadline), "PPP")}
          </p>
        </div>

        {/* Organizer */}
        <div className="flex items-center gap-4 pt-2">
          <img
            src={post.organizer.photo}
            alt={post.organizer.name}
            className="w-14 h-14 rounded-full border border-base-200 shadow"
          />

          <div>
            <p className="font-semibold text-base-content">
              {post.organizer.name}
            </p>
            <p className="text-sm text-base-content/80">
              {post.organizer.email}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
          <Link
            to={`/volunteer-post-details/${post._id}`}
            className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white rounded-full"
          >
            View Details
          </Link>

          <Link
            to={`/volunteer-post-applicants/${post._id}`}
            className="btn btn-sm bg-green-600 hover:bg-green-700 text-white rounded-full"
          >
            Applicants ({post.aplicant})
          </Link>

          <Link
            to={`/update-volunteer-post/${post._id}`}
            className="btn btn-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-full"
          >
            Update
          </Link>

          <button
            onClick={() => modernDelete(post._id)}
            className="btn btn-sm bg-red-600 hover:bg-red-700 text-white rounded-full"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------
   Main List Component
-------------------------------------------------- */

const MyVolunteerPosts = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

    const loadPosts = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerPost?email=${user.email}`
        );
        setPosts(res.data);
      } catch (error) {
        toast.error(error.message);
      }
    };

    loadPosts();
  }, [user?.email]);

  const handleDeleteBtn = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/volunteerPost/${id}`);
      toast.success("Post deleted successfully!");
      setPosts(posts.filter((post) => post._id !== id));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const modernDelete = (id) => {
    toast((t) => (
      <div className="flex gap-3 items-center">
        <p className="font-semibold">Are you sure?</p>
        <div className="flex gap-2">
          <button
            className="btn btn-sm bg-red-500 text-white"
            onClick={() => {
              handleDeleteBtn(id);
              toast.dismiss(t.id);
            }}
          >
            Yes
          </button>
          <button
            className="btn btn-sm bg-gray-300 text-black"
            onClick={() => toast.dismiss(t.id)}
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  if (!posts) {
    return (
      <div className="flex justify-center min-h-[70vh] items-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-16 container mx-auto min-h-[80vh] px-4">
      {/* Page Heading */}
      <h1 className="text-2xl md:text-4xl font-semibold mb-8">
        My Volunteer Posts
        <span className="ml-3 badge badge-soft badge-success" style={{ verticalAlign: "middle" }}>
          Total: {posts.length}
        </span>
      </h1>

      {/* Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <VolunteerPostCard
            key={post._id}
            post={post}
            modernDelete={modernDelete}
          />
        ))}
      </div>

      {/* My Volunteer Requests */}
      <div className="mt-16">
        <MyVolunteerReqPost />
      </div>
    </div>
  );
};

export default MyVolunteerPosts;
