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
  const [selectedCategory, setSelectedCategory] = useState("");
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
    <div className="min-h-screen pt-30 px-4 md:px-20 pb-16">
      {/* HEADER */}
      <div className="text-center mb-12">
        <span className="meta-badge small inline-block mb-3">Create</span>
        <h1 className="premium-title drop-shadow-sm">
          Create a Volunteer Post
        </h1>
        <div
          className="mx-auto mt-3 mb-4 w-32 h-1 rounded-full"
          style={{
            background:
              "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
          }}
        />
        <p className="premium-subtitle mt-3 text-lg max-w-2xl mx-auto">
          Publish a volunteer opportunity and help amazing people join your
          cause.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT SIDE - FORM */}
        <div className="lg:col-span-2 bg-black p-8 rounded-3xl shadow-2xl border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold premium-title drop-shadow-sm">Post Information</h2>
            <span className="meta-badge">Draft</span>
          </div>

          <form
            onSubmit={handleAddPost}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Thumbnail */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Thumbnail URL
              </label>
              <input
                type="text"
                name="thumbnail"
                placeholder="Enter image URL"
                className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                required
                onChange={(e) => setThumbnailPreview(e.target.value)}
              />
            </div>

            {/* Title */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Post Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter post title"
                className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col md:col-span-2 ">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Enter detailed description"
                rows={4}
                className="textarea w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50"
                required
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Category
              </label>
              <div className="dropdown w-full">
                <div
                  tabIndex={0}
                  role="button"
                  className="input w-full bg-neutral-900 text-white border-none rounded-xl h-12 flex items-center justify-between px-4 focus:ring-2 focus:ring-green-500/50 cursor-pointer"
                >
                  <span className={selectedCategory ? "text-white" : "text-gray-600"}>
                    {selectedCategory || "Select Category"}
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content z-50 menu p-2 shadow-xl bg-neutral-900 rounded-xl w-full mt-2 border border-white/10 text-gray-300"
                >
                  <li><a onClick={() => setSelectedCategory("Healthcare")}>Healthcare</a></li>
                  <li><a onClick={() => setSelectedCategory("Education")}>Education</a></li>
                  <li><a onClick={() => setSelectedCategory("Social Service")}>Social Service</a></li>
                  <li><a onClick={() => setSelectedCategory("Animal Welfare")}>Animal Welfare</a></li>
                </ul>
                <input type="hidden" name="category" value={selectedCategory} required />
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="Enter location"
                className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                required
              />
            </div>

            {/* Volunteers Needed */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Volunteers Needed
              </label>
              <input
                type="number"
                name="volunteersNeeded"
                placeholder="Number of volunteers"
                className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                min={1}
                required
              />
            </div>

            {/* Deadline */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Deadline
              </label>
              <DatePicker
                selected={deadline}
                onChange={(date) => setDeadline(date)}
                className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                minDate={new Date()}
                required
              />
            </div>

            {/* Organizer Name */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Organizer Name
              </label>
              <input
                type="text"
                value={user?.displayName}
                readOnly
                className="input w-full bg-neutral-900 text-gray-500 border-none rounded-xl h-12 cursor-not-allowed"
              />
            </div>

            {/* Organizer Email */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium text-gray-400 ml-1">
                Organizer Email
              </label>
              <input
                type="email"
                value={user?.email}
                readOnly
                className="input w-full bg-neutral-900 text-gray-500 border-none rounded-xl h-12 cursor-not-allowed"
              />
            </div>

            {/* Button */}
            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="btn w-full mt-2 bg-white text-black hover:bg-gray-200 border-none rounded-full text-lg font-bold h-12 shadow-lg hover:scale-[1.02] transition-transform"
              >
                Add Post
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE — PREVIEW + INFO */}
        <div className="space-y-8">
          {/* Thumbnail Preview */}
          <div className="bg-black rounded-3xl p-6 shadow-xl border border-white/10">
            <h3 className="text-xl premium-title drop-shadow-sm font-semibold text-base-content mb-3">
              Thumbnail Preview
            </h3>

            <div className="h-56 w-full bg-neutral-900 rounded-lg overflow-hidden">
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
          <div className="bg-black p-6 rounded-3xl shadow-lg border border-white/10">
            <h3 className="text-xl premium-title drop-shadow-sm font-semibold text-base-content mb-3">
              Tips for a Successful Post
            </h3>
            <ul className="text-gray-400 space-y-2">
              <li>• Use a high-quality thumbnail for better engagement.</li>
              <li>• Provide clear information about the volunteer tasks.</li>
              <li>• Choose a realistic deadline.</li>
              <li>• Describe the event benefits clearly.</li>
              <li>• Add a descriptive title to attract volunteers.</li>
            </ul>
          </div>
        </div>
      </div >
    </div >
  );
};

export default AddVolunteerPost;
