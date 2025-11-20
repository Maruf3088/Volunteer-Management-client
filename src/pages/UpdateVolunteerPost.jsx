import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateVolunteerPost = () => {
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerPost/${id}`
        );
        setPost(data);
        setLoading(false);
      } catch (error) {
        toast.error(`Failed to load data: ${error.message}`);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleUpdatePost = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedPost = {
      thumbnail: form.thumbnail.value,
      title: form.title.value,
      description: form.description.value,
      category: form.category.value,
      location: form.location.value,
      volunteersNeeded: Number(form.volunteersNeeded.value),
      deadline: post.deadline,
      organizer: {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
      },
    };

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/updateVolunteerPost/${id}`,
        updatedPost
      );

      toast.success("Post Updated Successfully!");
      navigate(`/volunteer-post-details/${id}`);
    } catch (error) {
      toast.error(`Update Failed: ${error.message}`);
    }
  };

  if (loading || !post) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-xl text-green-500"></span>
      </div>
    );
  }

  return (
    <div className="py-24 px-4 md:px-10 lg:px-20 min-h-screen bg-green-50">
      <div className="max-w-4xl mx-auto bg-green-100 shadow-2xl rounded-3xl border border-gray-200 p-10 md:p-14">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
            Update Volunteer Post
          </h2>
          <p className="text-gray-500 mt-2 text-md md:text-lg">
            Modify your volunteer post details and make it appealing
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleUpdatePost} className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Thumbnail */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Thumbnail URL</label>
            <input
              type="text"
              name="thumbnail"
              defaultValue={post.thumbnail}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50 placeholder-gray-400"
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          {/* Title */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Post Title</label>
            <input
              type="text"
              name="title"
              defaultValue={post.title}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50 placeholder-gray-400"
              placeholder="Enter post title"
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2 flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              defaultValue={post.description}
              rows={5}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50 placeholder-gray-400 resize-none"
              placeholder="Describe the volunteer opportunity..."
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Category</label>
            <select
              name="category"
              defaultValue={post.category}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Social Service">Social Service</option>
              <option value="Animal Welfare">Animal Welfare</option>
            </select>
          </div>

          {/* Location */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Location</label>
            <input
              type="text"
              name="location"
              defaultValue={post.location}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50"
              placeholder="City, State"
              required
            />
          </div>

          {/* Volunteers Needed */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Volunteers Needed</label>
            <input
              type="number"
              name="volunteersNeeded"
              defaultValue={post.volunteersNeeded}
              min={1}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50"
              required
            />
          </div>

          {/* Deadline */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Deadline</label>
            <DatePicker
              selected={new Date(post.deadline)}
              onChange={(date) =>
                setPost((prev) => ({ ...prev, deadline: date }))
              }
              minDate={new Date()}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 bg-gray-50"
            />
          </div>

          {/* Organizer Name */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Organizer Name</label>
            <input
              type="text"
              value={user?.displayName}
              readOnly
              className="w-full px-4 py-3 border rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Organizer Email */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Organizer Email</label>
            <input
              type="email"
              value={user?.email}
              readOnly
              className="w-full px-4 py-3 border rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-12 py-3 rounded-2xl shadow-lg transition-all hover:shadow-xl"
            >
              Update Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateVolunteerPost;
