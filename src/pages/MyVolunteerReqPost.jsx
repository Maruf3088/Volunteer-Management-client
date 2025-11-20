import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { MdOutlineCancel } from "react-icons/md";

const MyVolunteerReqPost = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerAplications?email=${user.email}`
        );
        setPosts(data);
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchData();
  }, [user?.email]);

  const handleDeleteBtn = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/volunteerAplications/${id}`
      );
      toast.success("Deleted Successfully!!");
      setPosts(posts.filter((post) => post._id !== id));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const modernDelete = (id) => {
    toast((t) => (
      <div className="flex gap-3 items-center">
        <p className="font-medium">Are you sure?</p>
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
            className="btn btn-sm bg-gray-300"
            onClick={() => toast.dismiss(t.id)}
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  return (
    <div className="mt-20 container mx-auto px-3 md:px-4 lg:px-0">
      <h1 className="text-2xl md:text-4xl font-bold mb-6 flex items-center gap-3 flex-wrap">
        My Volunteer Request Posts
        <span className="badge badge-success badge-soft px-3 py-2 text-green-400 text-sm">
          Total: {posts.length}
        </span>
      </h1>

      {posts.length === 0 && (
        <p className="text-center py-10 text-gray-500 text-base md:text-lg">
          No volunteer request posts found.
        </p>
      )}

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden shadow-lg rounded-xl border border-gray-200">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700 text-sm md:text-base">
            <tr>
              <th className="py-3">Post Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Organizer</th>
              <th>Deadline</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {posts.map((post) => (
              <tr key={post._id} className="hover:bg-gray-50 transition border-b">
                <td className="py-3 font-semibold text-gray-900">
                  <Link
                    to={`/volunteer-post-details/${post.postId}`}
                    className="hover:text-blue-600 transition"
                  >
                    {post.title}
                  </Link>
                </td>
                <td className="text-gray-600 font-medium capitalize">{post.category}</td>
                <td>
                  <span
                    className={`badge  px-3 py-2 text-sm capitalize ${
                      post.status === "rejected"
                        ? "badge-error badge-soft"
                        : post.status === "accepted"
                        ? "badge-success badge-soft"
                        : "badge-info badge-soft"
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">
                      {post.organizer.organizerName}
                    </span>
                    <span className="text-xs text-gray-500 truncate w-36 md:w-auto">
                      {post.organizer.organizerEmail}
                    </span>
                  </div>
                </td>
                <td className="text-gray-700 font-medium">
                  {new Date(post.deadline).toLocaleDateString()}
                </td>
                <td>
                  <div className="flex gap-2 justify-center flex-wrap">
                    <Link
                      to={`/volunteer-post-details/${post.postId}`}
                      className="btn btn-xs bg-blue-600 text-white hover:bg-blue-700 rounded-full"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => modernDelete(post._id)}
                      className="btn btn-xs bg-red-600 text-white hover:bg-red-700 rounded-full flex items-center gap-1"
                    >
                      <MdOutlineCancel className="text-lg" />
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="md:hidden flex flex-col gap-4">
        {posts.map((post) => (
          <div
            key={post._id}
            className="border rounded-xl p-4 shadow hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold text-lg">{post.title}</h2>
                <p className="text-gray-500 text-sm">{post.category}</p>
              </div>
              <span
                className={`badge px-3 py-1 text-sm capitalize ${
                  post.status === "rejected"
                    ? "badge-error"
                    : post.status === "accepted"
                    ? "badge-success"
                    : "badge-info"
                }`}
              >
                {post.status}
              </span>
            </div>

            <div className="mt-3 text-gray-600 text-sm">
              <p>
                Organizer:{" "}
                <span className="font-medium">{post.organizer.organizerName}</span>
              </p>
              <p>Email: {post.organizer.organizerEmail}</p>
              <p>Deadline: {new Date(post.deadline).toLocaleDateString()}</p>
            </div>

            <div className="mt-4 flex gap-2 flex-wrap">
              <Link
                to={`/volunteer-post-details/${post.postId}`}
                className="btn btn-sm bg-blue-600 text-white hover:bg-blue-700 rounded-full flex-1"
              >
                View
              </Link>
              <button
                onClick={() => modernDelete(post._id)}
                className="btn btn-sm bg-red-600 text-white hover:bg-red-700 rounded-full flex-1 flex items-center justify-center gap-1"
              >
                <MdOutlineCancel className="text-lg" />
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyVolunteerReqPost;
