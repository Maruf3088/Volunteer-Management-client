import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaFileAlt,
  FaMapMarkerAlt,
  FaUser,
  FaLink,
  FaGlobe,
} from "react-icons/fa";
import { MdOutlineCancel, MdPending, MdDone, MdClose } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const Aplicants = () => {
  const { id } = useParams();
  const [aplicants, setAplicants] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/aplicants?id=${id}`
        );
        setAplicants(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, [id]);

  const handleStatusChange = async (aplicantId, newStatus) => {
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_API_URL}/updateApplicantStatus/${aplicantId}`,
        { status: newStatus }
      );

      if (res.data.modifiedCount > 0) {
        toast.success("Status Updated");
        setAplicants((prev) =>
          prev.map((item) =>
            item._id === aplicantId ? { ...item, status: newStatus } : item
          )
        );
      }
    } catch (error) {
      console.log(`Failed to update status:${error.message}`);
    }
  };

  const handleDeleteAplicant = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/volunteerAplications/${id}`
      );
      toast.success("Applicant Deleted!");
      setAplicants((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err.message);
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
              handleDeleteAplicant(id);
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

  if (!aplicants) {
    return (
      <div className="flex justify-center my-10 min-h-[75vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-28 pb-20 min-h-[75vh]">
      <h1 className="text-4xl font-bold mb-6 text-base-content">
        Applicants ({aplicants.length})
      </h1>

      <div className="overflow-x-auto bg-base-100 shadow-2xl rounded-2xl border border-base-200 glass">
        <table className="table w-full">
          <thead className="bg-base-200 text-base-content text-lg font-semibold">
            <tr>
              <th>Volunteer Info</th>
              <th>Post Info</th>
              <th>Links</th>
              <th>Suggestion</th>
              <th>Status</th>
              <th className="text-center">Cancel</th>
            </tr>
          </thead>

          <tbody>
            {aplicants.map((aplicant) => (
              <tr
                key={aplicant._id}
                className="hover:bg-base-200/40 transition duration-200"
              >
                {/* Volunteer Info */}
                <td>
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-lg text-base-content flex items-center gap-2">
                      <FaUser className="text-green-600" />
                      {aplicant.volunteer.volunteerName}
                    </p>

                    <p className="flex items-center gap-2 text-sm text-base-content/80">
                      <FaEnvelope className="text-blue-600" />
                      {aplicant.volunteer.volunteerEmail}
                    </p>
                  </div>
                </td>

                {/* Post Info */}
                <td>
                  <div className="flex flex-col gap-1">
                    <Link
                      to={`/volunteer-post-details/${aplicant.postId}`}
                      className="font-bold text-lg text-base-content hover:text-green-600 duration-200"
                    >
                      {aplicant.title}
                    </Link>

                    <p className="flex items-center gap-2 text-sm text-base-content/80">
                      <FaMapMarkerAlt className="text-red-500" />
                      {aplicant.location}
                    </p>
                  </div>
                </td>

                {/* Resume + LinkedIn + Portfolio */}
                <td>
                  <div className="flex flex-col gap-2">
                    <a
                      href={aplicant.volunteer.resumeUrl}
                      target="_blank"
                      className="badge badge-lg badge-success flex items-center gap-2 cursor-pointer"
                    >
                      <FaFileAlt /> Resume
                    </a>

                    {aplicant.volunteer.linkedin && (
                      <a
                        href={aplicant.volunteer.linkedin}
                        target="_blank"
                        className="badge badge-info badge-lg flex items-center gap-2 cursor-pointer"
                      >
                        <FaLink /> LinkedIn
                      </a>
                    )}

                    {aplicant.volunteer.portfolio && (
                      <a
                        href={aplicant.volunteer.portfolio}
                        target="_blank"
                        className="badge badge-warning badge-lg flex items-center gap-2 cursor-pointer"
                      >
                        <FaGlobe /> Portfolio
                      </a>
                    )}
                  </div>
                </td>

                {/* Suggestion */}
                <td>
                  <p className="text-base-content/80 text-sm leading-6 max-w-xs">
                    {aplicant.suggestion}
                  </p>
                </td>

                {/* Status Dropdown */}
                <td>
                  <select
                    className="select select-bordered select-sm w-full max-w-xs"
                    value={aplicant.status || "pending"}
                    disabled={aplicant.status !== "requested"}
                    onChange={(e) =>
                      handleStatusChange(aplicant._id, e.target.value)
                    }
                  >
                    <option value="pending">⌛ Pending</option>
                    <option value="accepted" className="text-green-600">
                      ✔ Accepted
                    </option>
                    <option value="rejected" className="text-red-600">
                      ✖ Rejected
                    </option>
                  </select>
                </td>

                {/* Cancel Button */}
                <td>
                  <div className="flex justify-center">
                    <button
                      onClick={() => modernDelete(aplicant._id)}
                      className="rounded-full p-2 bg-red-500 hover:bg-red-700 text-white shadow-md"
                    >
                      <MdOutlineCancel className="text-2xl" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Aplicants;
