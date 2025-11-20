import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

const MyProfile = () => {
  const { user, signOutUser } = useContext(AuthContext);

  return (
    <div className="container mx-auto min-h-screen items-center px-4 flex justify-center">
      <div className="w-full lg:w-3/4 bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* LEFT SIDE */}
        <div className="lg:w-1/2 bg-green-400 text-white p-10 flex flex-col justify-center items-center">
         

          {/* Profile Picture */}
          <img
            src={user?.photoURL || "https://i.ibb.co/G9DC8S0/user.png"}
            alt="profile"
            className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover mt-6"
          />

          <h2 className="text-3xl font-bold mt-4 text-center">
            {user?.displayName || "Anonymous User"}
          </h2>
          <p className="text-gray-200 text-center mt-1">{user?.email}</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:w-1/2 p-10 bg-white">
          <h3 className="text-2xl font-semibold border-b pb-3 text-gray-700">
            Profile Information
          </h3>

          <div className="mt-5 space-y-4 text-gray-700">

            <p className="flex items-center gap-3">
              <FaUser className="text-green-600" />
              <span className="font-semibold">Name:</span>
              {user?.displayName || "Not Provided"}
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-green-600" />
              <span className="font-semibold">Email:</span> {user?.email}
            </p>

            <p className="flex items-center gap-3">
              <FaCalendarAlt className="text-green-600" />
              <span className="font-semibold">Email Verified:</span>
              {user?.emailVerified ? "Yes" : "No"}
            </p>

            <p className="flex items-center gap-3">
              <FaUser className="text-green-600" />
              <span className="font-semibold">User ID:</span> {user?.uid}
            </p>

            {/* Fake Data */}
            <p className="flex items-center gap-3">
              <FaPhone className="text-green-600" />
              <span className="font-semibold">Phone:</span> +880 1755-XXXXXX
            </p>

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-green-600" />
              <span className="font-semibold">Location:</span> Chittagong, Bangladesh
            </p>

            <p className="flex items-center gap-3">
              <FaCalendarAlt className="text-green-600" />
              <span className="font-semibold">Member Since:</span> January 2024
            </p>
          </div>

          {/* Logout Button */}
          <div className="mt-10">
            <button
              onClick={signOutUser}
              className="w-full py-3 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
