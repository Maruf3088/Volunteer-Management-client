import axios from "axios";
import React, { useEffect, useState } from "react";
import VolunteerSinglePostCard from "../component/VolunteerSinglePostCard";
import { FaSearch } from "react-icons/fa";

const AllVolunteerPost = () => {
    const [posts, setPosts] = useState([]);
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [locations, setLocations] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState("Select category");
    const [selectedLocation, setSelectedLocation] = useState("Select location");
    const [searchText, setSearchText] = useState("");

    const [categoryOpen, setCategoryOpen] = useState(false);
    const [locationOpen, setLocationOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const [loading, setLoading] = useState(true);

    // Fetch Posts
    useEffect(() => {
        const fetchAllPost = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(
                    `${import.meta.env.VITE_API_URL}/volunteerPost`
                );

                setPosts(data);
                setFilteredPosts(data);

                // Categories
                setCategories([
                    "Select category",
                    ...new Set(data.map((p) => p.category)),
                ]);

                // Locations
                setLocations([
                    "Select location",
                    ...new Set(data.map((p) => p.location)),
                ]);
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAllPost();
    }, []);

    // Filter Logic
    useEffect(() => {
        let filtered = posts || [];

        // Category Filter (fixed)
        if (selectedCategory !== "Select category") {
            filtered = filtered.filter((p) => p.category === selectedCategory);
        }

        // Location Filter
        if (selectedLocation !== "Select location") {
            filtered = filtered.filter((p) => p.location === selectedLocation);
        }

        // Search Filter
        if (searchText.trim() !== "") {
            const q = searchText.toLowerCase();
            filtered = filtered.filter((p) => {
                const title = (p.title || "").toLowerCase();
                const desc = (p.description || "").toLowerCase();
                return title.includes(q) || desc.includes(q);
            });
        }

        setFilteredPosts(filtered);
        setCurrentPage(1);
    }, [selectedCategory, selectedLocation, searchText, posts]);

    // Pagination Logic
    const indexOfLast = currentPage * postsPerPage;
    const indexOfFirst = indexOfLast - postsPerPage;
    const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    return (
        <div className="container mx-auto py-30 px-4 md:px-0 min-h-[75vh]">
            {loading && (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}

            {!loading && (
                <>
                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="meta-badge small inline-block mb-3">
                            Opportunities
                        </span>
                        <h1 className="premium-title text-green-600 mb-2">
                            Volunteer Opportunities Await!
                        </h1>
                        <div
                            className="mx-auto mb-4 w-28 h-1 rounded-full"
                            style={{
                                background:
                                    "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
                            }}
                        />
                        <p className="premium-subtitle text-md md:text-lg w-full md:w-2/3 mx-auto">
                            Explore current volunteer needs and make a difference in your
                            community.
                        </p>
                    </div>

                    {/* Search + Filters */}
                    <div className="w-full mb-8 relative z-[200]">
                        <div className="glass-strong bg-base-100/60 backdrop-blur-sm rounded-xl shadow-md p-4 flex flex-col md:flex-row items-center gap-4">
                            {/* Search */}
                            <div className="relative w-full md:w-[40%]">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-base-content/60">
                                    <FaSearch className="h-4 w-4" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by title or description..."
                                    className="w-full bg-transparent border border-base-200/40 rounded-full py-3 pl-12 pr-4 placeholder:text-base-content/50 focus:outline-none focus:border-green-300 transition shadow-sm"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                />
                            </div>

                            {/* Filters */}
                            <div className="flex flex-wrap gap-3 justify-center md:justify-end w-full md:w-[60%] items-center relative z-[100]">

                                {/* Category Dropdown */}
                                <div className="relative">
                                    <button
                                        onClick={() => {
                                            setCategoryOpen(!categoryOpen);
                                            setLocationOpen(false);
                                        }}
                                        className="py-3 px-5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all hover:bg-black/50 cursor-pointer flex items-center gap-2 min-w-[160px]"
                                    >
                                        <span className="text-sm">{selectedCategory}</span>
                                        <svg
                                            className={`w-4 h-4 transition-transform ${categoryOpen ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {categoryOpen && (
                                        <div className="absolute top-full mt-2 w-full min-w-[200px] bg-black/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[9999]">
                                            {categories.map((cat) => (
                                                <button
                                                    key={cat}
                                                    onClick={() => {
                                                        setSelectedCategory(cat);
                                                        setCategoryOpen(false);
                                                    }}
                                                    className={`w-full text-left px-4 py-2.5 text-sm transition-all ${selectedCategory === cat
                                                        ? 'bg-green-500/20 text-green-400'
                                                        : 'text-white hover:bg-white/10'
                                                        }`}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Location Dropdown */}
                                <div className="relative">
                                    <button
                                        onClick={() => {
                                            setLocationOpen(!locationOpen);
                                            setCategoryOpen(false);
                                        }}
                                        className="py-3 px-5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all hover:bg-black/50 cursor-pointer flex items-center gap-2 min-w-[160px]"
                                    >
                                        <span className="text-sm">{selectedLocation}</span>
                                        <svg
                                            className={`w-4 h-4 transition-transform ${locationOpen ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {locationOpen && (
                                        <div className="absolute top-full mt-2 w-full min-w-[200px] bg-black/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[9999]">
                                            {locations.map((loc) => (
                                                <button
                                                    key={loc}
                                                    onClick={() => {
                                                        setSelectedLocation(loc);
                                                        setLocationOpen(false);
                                                    }}
                                                    className={`w-full text-left px-4 py-2.5 text-sm transition-all ${selectedLocation === loc
                                                        ? 'bg-green-500/20 text-green-400'
                                                        : 'text-white hover:bg-white/10'
                                                        }`}
                                                >
                                                    {loc}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Posts */}
                    {currentPosts.length === 0 ? (
                        <p className="text-center text-gray-500 mt-20">No posts found.</p>
                    ) : (
                        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                            {currentPosts.map((post) => (
                                <VolunteerSinglePostCard key={post._id} post={post} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-3 mt-12 flex-wrap">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => p - 1)}
                                className="px-3 py-1 rounded-full disabled:opacity-50 bg-base-100 border border-base-200/40 hover:shadow-sm transition"
                            >
                                Prev
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`px-4 py-1 rounded-full border transition ${currentPage === i + 1
                                        ? "bg-linear-to-r from-green-400 to-teal-300 text-white shadow-md scale-105"
                                        : "bg-base-100 hover:scale-105 hover:shadow-sm"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((p) => p + 1)}
                                className="px-3 py-1 rounded-full disabled:opacity-50 bg-base-100 border border-base-200/40 hover:shadow-sm transition"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default AllVolunteerPost;
