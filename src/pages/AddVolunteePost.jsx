import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddVolunteerPost = () => {
  const { user } = useContext(AuthContext);
  const [deadline, setDeadline] = useState(new Date());
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const navigate = useNavigate();

  const handleAddPost = (e) => {
    e.preventDefault();
    const form = e.target;

    const postData = {
      thumbnail: form.thumbnail.value,
      title: form.title.value,
      description: form.description.value,
      category: form.category.value,
      location: form.location.value,
      volunteersNeeded: parseFloat(form.volunteersNeeded.value),
      deadline: deadline,
      organizer: {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
      },
      aplicant: 0,
    };

    try {
      axios.post(`${import.meta.env.VITE_API_URL}/addVolunteerPost`, postData);

      toast.success("Post added successfully!");
      form.reset();
      navigate("/my-volunteer-posts");
    } catch (error) {
       console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 to-white pt-30 px-4 md:px-20 pb-16">
      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-700 drop-shadow-sm">
          Create a Volunteer Post
        </h1>
        <p className="text-gray-600 mt-3 text-lg max-w-2xl mx-auto">
          Publish a volunteer opportunity and help amazing people join your cause.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT SIDE - FORM */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl border">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Post Information
          </h2>

          <form onSubmit={handleAddPost} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Thumbnail */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Thumbnail URL</label>
              <input
                type="text"
                name="thumbnail"
                placeholder="Enter image URL"
                className="input input-bordered"
                required
                onChange={(e) => setThumbnailPreview(e.target.value)}
              />
            </div>

            {/* Title */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Post Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter post title"
                className="input input-bordered"
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col md:col-span-2 ">
              <label className="mb-2 font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                placeholder="Enter detailed description"
                rows={4}
                className="textarea textarea-bordered"
                required
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Category</label>
              <select
                name="category"
                className="select select-bordered"
                required
              >
                <option value="">Select Category</option>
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
                placeholder="Enter location"
                className="input input-bordered"
                required
              />
            </div>

            {/* Volunteers Needed */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Volunteers Needed</label>
              <input
                type="number"
                name="volunteersNeeded"
                placeholder="Number of volunteers"
                className="input input-bordered"
                min={1}
                required
              />
            </div>

            {/* Deadline */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Deadline</label>
              <DatePicker
                selected={deadline}
                onChange={(date) => setDeadline(date)}
                className="input input-bordered"
                minDate={new Date()}
                required
              />
            </div>

            {/* Organizer Name */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Organizer Name</label>
              <input
                type="text"
                value={user?.displayName}
                readOnly
                className="input input-bordered bg-gray-100"
              />
            </div>

            {/* Organizer Email */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-700">Organizer Email</label>
              <input
                type="email"
                value={user?.email}
                readOnly
                className="input input-bordered bg-gray-100"
              />
            </div>

            {/* Button */}
            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="btn btn-success w-full text-lg shadow-md"
              >
                Add Post
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE — PREVIEW + INFO */}
        <div className="space-y-8">
          {/* Thumbnail Preview */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border">
            <h3 className="text-xl font-bold text-green-700 mb-3">
              Thumbnail Preview
            </h3>

            <div className="h-56 w-full bg-gray-200 rounded-lg overflow-hidden">
              {thumbnailPreview ? (
                <img
                  src={thumbnailPreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex justify-center items-center h-full text-gray-500">
                  No preview available
                </div>
              )}
            </div>
          </div>

          {/* Extra Info */}
          <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-200">
            <h3 className="text-xl font-bold text-green-700 mb-3">
              Tips for a Successful Post
            </h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Use a high-quality thumbnail for better engagement.</li>
              <li>• Provide clear information about the volunteer tasks.</li>
              <li>• Choose a realistic deadline.</li>
              <li>• Describe the event benefits clearly.</li>
              <li>• Add a descriptive title to attract volunteers.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddVolunteerPost;
