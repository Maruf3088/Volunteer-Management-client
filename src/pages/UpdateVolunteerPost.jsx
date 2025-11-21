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
            <div className="flex justify-center items-center h-screen bg-black">
                <span className="loading loading-spinner loading-xl text-white"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-30 px-4 md:px-20 pb-16">
            {/* HEADER */}
            <div className="text-center mb-12">
                <span className="meta-badge small inline-block mb-3">Edit</span>
                <h1 className="premium-title drop-shadow-sm">
                    Update Volunteer Post
                </h1>
                <div
                    className="mx-auto mt-3 mb-4 w-32 h-1 rounded-full"
                    style={{
                        background:
                            "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
                    }}
                />
                <p className="premium-subtitle mt-3 text-lg max-w-2xl mx-auto">
                    Refine your post details to attract the right volunteers.
                </p>
            </div>

            <div className="max-w-4xl mx-auto bg-black p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/10">
                <form
                    onSubmit={handleUpdatePost}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {/* Thumbnail */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-gray-400 ml-1">
                            Thumbnail URL
                        </label>
                        <input
                            type="text"
                            name="thumbnail"
                            defaultValue={post.thumbnail}
                            className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                            placeholder="https://example.com/image.jpg"
                            required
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
                            defaultValue={post.title}
                            className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                            placeholder="Enter post title"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2 flex flex-col">
                        <label className="mb-2 font-medium text-gray-400 ml-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            defaultValue={post.description}
                            rows={5}
                            className="textarea w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50"
                            placeholder="Describe the volunteer opportunity..."
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-gray-400 ml-1">
                            Category
                        </label>
                        <select
                            name="category"
                            defaultValue={post.category}
                            className="select w-full bg-neutral-900 text-white border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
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
                        <label className="mb-2 font-medium text-gray-400 ml-1">
                            Location
                        </label>
                        <input
                            type="text"
                            name="location"
                            defaultValue={post.location}
                            className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                            placeholder="City, State"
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
                            defaultValue={post.volunteersNeeded}
                            min={1}
                            className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
                            required
                        />
                    </div>

                    {/* Deadline */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-gray-400 ml-1">
                            Deadline
                        </label>
                        <DatePicker
                            selected={new Date(post.deadline)}
                            onChange={(date) =>
                                setPost((prev) => ({ ...prev, deadline: date }))
                            }
                            minDate={new Date()}
                            className="input w-full bg-neutral-900 text-white placeholder-gray-600 border-none rounded-xl focus:ring-2 focus:ring-green-500/50 h-12"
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

                    {/* Submit Button */}
                    <div className="md:col-span-2 flex justify-center mt-6">
                        <button
                            type="submit"
                            className="btn w-full bg-white text-black hover:bg-gray-200 border-none rounded-full text-lg font-bold h-14 shadow-lg hover:scale-[1.02] transition-transform"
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
