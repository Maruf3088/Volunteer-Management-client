import axios from "axios";
import React, { useEffect, useState } from "react";
import VolunteerSinglePostCard from "../component/VolunteerSinglePostCard";
import { FaSearch } from "react-icons/fa";

const AllVolunteerPost = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Loading State
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllPost = async () => {
      try {
        setLoading(true); // start loading
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/volunteerPost`
        );
        
        setPosts(data);
        setFilteredPosts(data);
        setCategories(["All", ...new Set(data.map((p) => p.category))]);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false); // stop loading
      }
    };
    fetchAllPost();
  }, []);

  // Filter Logic
  useEffect(() => {
    let filtered = posts;
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    if (searchText.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchText.toLowerCase()) ||
        p.description.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    setFilteredPosts(filtered);
    setCurrentPage(1);
  }, [selectedCategory, searchText, posts]);

  // Pagination
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="container mx-auto py-30 px-4 md:px-0 min-h-[75vh]">
      
      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {!loading && (
        <>
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-bold text-3xl md:text-5xl text-green-600 mb-2">
              Volunteer Opportunities Await!
            </h1>
            <p className="text-gray-500 text-md md:text-lg w-full md:w-2/3 mx-auto">
              Explore current volunteer needs and make a difference in your community.
            </p>
          </div>

          {/* Search + Categories */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            
            {/* Search Input */}
            <div className="relative w-full md:w-1/3">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or description..."
                className="w-full border border-gray-300 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === cat
                      ? "bg-green-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-green-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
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
            <div className="flex justify-center gap-2 mt-12 flex-wrap">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 border rounded-full disabled:opacity-50 hover:bg-green-100 transition"
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-1 rounded-full border transition ${
                    currentPage === i + 1
                      ? "bg-green-500 text-white shadow-md"
                      : "hover:bg-green-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 border rounded-full disabled:opacity-50 hover:bg-green-100 transition"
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
