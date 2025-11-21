import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import {
  FaRegUser,
  FaEnvelope,
  FaCheckCircle,
  FaIdBadge,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClipboardList,
  FaHandsHelping,
  FaEdit,
  FaSignOutAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

const MyProfile = () => {
  const { user, signOutUser } = useContext(AuthContext);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <div className="min-h-screen pt-30 px-4 md:px-20 pb-20 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto relative z-10"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="meta-badge small inline-block mb-3">
            Personal Account
          </span>
          <h1 className="premium-title text-4xl md:text-5xl mb-4 drop-shadow-lg">
            My Profile
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Manage your personal information and track your volunteer activities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN - Identity Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-1"
          >
            <div className="glass-ultra rounded-[2.5rem] p-8 text-center relative overflow-hidden border border-white/10 shadow-2xl">
              {/* Decorative Top Gradient */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-500/20 to-transparent pointer-events-none" />

              <div className="relative z-10">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-green-400 blur-2xl opacity-20 rounded-full transform scale-110" />
                  <img
                    src={user?.photoURL || "https://i.ibb.co/G9DC8S0/user.png"}
                    alt="profile"
                    className="w-40 h-40 rounded-full object-cover border-4 border-white/10 shadow-2xl relative z-10"
                  />
                  <div className="absolute bottom-2 right-2 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20 border border-white/20">
                    PRO
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-1">
                  {user?.displayName || "Anonymous User"}
                </h2>
                <p className="text-gray-400 text-sm mb-6">{user?.email}</p>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2 mb-8">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <div className="text-green-400 text-lg font-bold">12</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Posts</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <div className="text-blue-400 text-lg font-bold">04</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Reqs</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <div className="text-purple-400 text-lg font-bold">4.9</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Rating</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button className="btn-liquid w-full flex items-center justify-center gap-2 py-3 font-semibold text-sm">
                    <FaEdit /> Edit Profile
                  </button>
                  <button
                    onClick={signOutUser}
                    className="w-full py-3 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-semibold"
                  >
                    <FaSignOutAlt /> Log Out
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Details Grid */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info Card */}
            <div className="glass-ultra rounded-[2.5rem] p-8 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />

              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-sm">
                  <FaIdBadge />
                </span>
                Account Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoTile
                  icon={<FaRegUser />}
                  label="Full Name"
                  value={user?.displayName || "Not Provided"}
                  color="text-blue-400"
                  bg="bg-blue-500/10"
                />
                <InfoTile
                  icon={<FaEnvelope />}
                  label="Email Address"
                  value={user?.email}
                  color="text-purple-400"
                  bg="bg-purple-500/10"
                />
                <InfoTile
                  icon={<FaCheckCircle />}
                  label="Verification Status"
                  value={user?.emailVerified ? "Verified Account" : "Unverified"}
                  color={user?.emailVerified ? "text-green-400" : "text-yellow-400"}
                  bg={user?.emailVerified ? "bg-green-500/10" : "bg-yellow-500/10"}
                />
                <InfoTile
                  icon={<FaIdBadge />}
                  label="User ID"
                  value={user?.uid?.slice(0, 12) + "..."}
                  color="text-pink-400"
                  bg="bg-pink-500/10"
                />
                <InfoTile
                  icon={<FaPhone />}
                  label="Phone Number"
                  value="+880 1755-XXXXXX"
                  color="text-cyan-400"
                  bg="bg-cyan-500/10"
                />
                <InfoTile
                  icon={<FaMapMarkerAlt />}
                  label="Location"
                  value="Chittagong, Bangladesh"
                  color="text-orange-400"
                  bg="bg-orange-500/10"
                />
              </div>
            </div>

            {/* Activity Summary */}
            <div className="glass-ultra rounded-[2.5rem] p-8 border border-white/10 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">
                  <FaClipboardList />
                </span>
                Recent Activity
              </h3>

              <div className="space-y-4">
                <ActivityItem
                  title="Joined 'Beach Cleanup 2024'"
                  date="2 days ago"
                  type="Joined"
                />
                <ActivityItem
                  title="Created 'Food Drive for Flood Victims'"
                  date="1 week ago"
                  type="Created"
                />
                <ActivityItem
                  title="Updated Profile Information"
                  date="2 weeks ago"
                  type="System"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

// Helper Components for Cleaner Code
const InfoTile = ({ icon, label, value, color, bg }) => (
  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors duration-300 group">
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center text-lg shadow-inner group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">{label}</p>
        <p className="text-white font-semibold break-all">{value}</p>
      </div>
    </div>
  </div>
);

const ActivityItem = ({ title, date, type }) => (
  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
      <div>
        <p className="text-white font-medium text-sm">{title}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5">
      {type}
    </span>
  </div>
);

export default MyProfile;
