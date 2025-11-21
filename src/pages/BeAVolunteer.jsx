import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaListUl } from "react-icons/fa";
import { MdCategory, MdDateRange, MdPeople } from "react-icons/md";

const BeAVolunteer = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerPost/${id}`
        );
        setPost(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (id) fetchData();
  }, [id]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const formData = {
      postId: id,
      title: form.title.value,
      category: form.category.value,
      location: form.location.value,
      organizer: {
        organizerName: form.organizerName.value,
        organizerEmail: form.organizerEmail.value,
      },
      volunteer: {
        volunteerName: user.displayName,
        volunteerEmail: user.email,
        resume: form.resume.value,
        linkedin: form.linkedin.value,
        portfolio: form.portfolio.value,
      },
      volunteerNeeded: form.volunteerNeeded.value,
      deadline: form.deadline.value,
      suggestion: form.suggestion.value,
      status: "requested",
    };

    // Fetch all applications
    let postReq = [];
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/volunteerAplications`
      );
      postReq = data;
    } catch (error) {
      console.log(error.message);
    }

    // Duplicate check
    const alreadyApplied = postReq.some(
      (post) =>
        post.postId === formData.postId &&
        post.volunteer.volunteerEmail === formData.volunteer.volunteerEmail
    );

    if (alreadyApplied) {
      return toast.error("You already applied for this post!");
    }

    // Extra validations
    if (formData.organizer.organizerEmail === user.email)
      return toast.error("You cannot apply to your own post!");

    if (new Date() > new Date(formData.deadline))
      return toast.error("Deadline is already over!");

    if (formData.volunteerNeeded <= 0)
      return toast.error("No volunteers needed for this post.");

    // Submit request
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/volunteerAplications`,
        formData
      );
      form.reset();
      navigate("/my-volunteer-posts");
      toast.success("Request Sent!");
    } catch (error) {
      console.log(error.message);
    }
  };

  if (!post) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-30 px-4">
      {/* HEADER */}
      <div className="text-center mb-12">
        <span className="meta-badge small inline-block mb-3">Apply</span>
        <h1 className="premium-title text-green-600">Become a Volunteer</h1>
        <div
          className="mx-auto mt-3 mb-4 w-28 h-1 rounded-full"
          style={{
            background:
              "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
          }}
        />
        <p className="premium-subtitle mt-3 text-base md:text-lg max-w-2xl mx-auto">
          Review event details and submit your volunteer request.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 bg-base-100 p-6 md:p-10 rounded-2xl shadow-xl border border-base-200 glass-strong premium-card">
          <div className="relative rounded-xl overflow-hidden mb-6">
            <img
              src={post.thumbnail}
              className="w-full h-60 md:h-80 object-cover rounded-xl shadow-lg"
              alt="event"
            />
            <div className="absolute left-4 top-4 px-3 py-1 rounded-full bg-linear-to-r from-green-400 to-teal-300 text-white text-sm font-semibold shadow-md">
              {post.category}
            </div>
            <div className="absolute left-0 bottom-0 right-0 h-20 bg-linear-to-t from-black/40 via-transparent rounded-b-xl" />
          </div>

          {/* INFO BOX */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-base-200/40 p-6 rounded-xl mb-8 glass-strong shadow-inner">
            <div className="flex gap-3 items-cen">
              <FaListUl className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">Event Title</h3>
                <p>{post.title}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <MdCategory className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">Category</h3>
                <p className="text-base-content/85">{post.category}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <FaMapMarkerAlt className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">Location</h3>
                <p className="text-base-content/85">{post.location}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <MdPeople className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">
                  Volunteers Needed
                </h3>
                <p className="text-base-content/85">{post.volunteersNeeded}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <MdDateRange className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">Deadline</h3>
                <p className="text-base-content/85">
                  {new Date(post.deadline).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <FaUser className="text-green-700 text-xl mt-1" />
              <div>
                <h3 className="font-bold text-base-content">Organizer</h3>
                <p className="text-base-content/90">{post.organizer.name}</p>
                <p className="text-base-content/70 text-sm">
                  {post.organizer.email}
                </p>
              </div>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold">About the Event</h2>
              <span className="meta-badge">{post.category}</span>
            </div>
            <p className="text-base-content/90">{post.description}</p>
          </div>
        </div>
        {/* RIGHT SIDE FORM */}
        <div className="bg-base-100/60 p-6 md:p-8 rounded-2xl shadow-xl border border-base-200 sticky top-10 h-fit glass-strong premium-card">
          <h2 className="text-2xl font-bold text-base-content mb-6">
            Submit Your Request
          </h2>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <input type="hidden" name="title" value={post.title} />
            <input type="hidden" name="category" value={post.category} />
            <input type="hidden" name="location" value={post.location} />
            <input
              type="hidden"
              name="organizerName"
              value={post.organizer.name}
            />
            <input
              type="hidden"
              name="organizerEmail"
              value={post.organizer.email}
            />
            <input type="hidden" name="deadline" value={post.deadline} />
            <input
              type="hidden"
              name="volunteerNeeded"
              value={post.volunteersNeeded}
            />

            {/* User Name */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                Your Name
              </label>
              <input
                className="input input-bordered w-full bg-transparent border-base-200 text-base-content premium-input"
                readOnly
                value={user?.displayName}
              />
            </div>

            {/* User Email */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                Your Email
              </label>
              <input
                className="input input-bordered w-full bg-transparent border-base-200 text-base-content premium-input"
                readOnly
                value={user?.email}
              />
            </div>

            {/* Resume URL (required) */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                Resume URL *
              </label>
              <input
                name="resume"
                required
                type="url"
                placeholder="https://drive.google.com/your_resume"
                className="input input-bordered w-full bg-transparent border-base-200 text-base-content premium-input"
              />
            </div>

            {/* LinkedIn URL */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                LinkedIn URL
              </label>
              <input
                name="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/username"
                className="input input-bordered w-full bg-transparent border-base-200 text-base-content premium-input"
              />
            </div>

            {/* Portfolio URL */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                Portfolio URL
              </label>
              <input
                name="portfolio"
                type="url"
                placeholder="https://yourportfolio.com"
                className="input input-bordered w-full bg-transparent border-base-200 text-base-content premium-input"
              />
            </div>

            {/* Suggestion */}
            <div>
              <label className="font-semibold text-base-content mb-2 block">
                Suggestion
              </label>
              <textarea
                name="suggestion"
                required
                placeholder="Write your suggestion..."
                className="textarea textarea-bordered w-full h-28 bg-transparent border-base-200 text-base-content premium-input"
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn w-full text-lg shadow-md premium-btn py-3 rounded-full"
            >
              Request to Volunteer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BeAVolunteer;
