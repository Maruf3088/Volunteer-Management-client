import React, { useContext, useState } from "react";
import registerbg from "../assets/register.jpg";
import {
  HiOutlineLockClosed,
  HiOutlineMail,
  HiOutlineUser,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePhotograph,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Register = () => {
  const { createUser, signOutUser, signInWithGoogle, updateUserProfile } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const handleRegisterBtn = (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photoURL = form.photoUrl.value;
    const rePassword = form.rePassword.value;

    // Password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (password !== rePassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters long and include both uppercase and lowercase letters"
      );
      return;
    }

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, photoURL);
        signOutUser();
        navigate("/login");
        form.reset();
        toast.success("Registration successful");
      })
      .catch((error) => toast.error(error.message));
  };

  const handleGoogleBtn = () => {
    signInWithGoogle()
      .then(() => {
        navigate(location.state?.from || "/");
        toast.success("Registration successful via Google");
      })
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 pt-24 pb-8 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col md:flex-row w-full max-w-3xl glass-ultra rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 relative z-10"
      >
        {/* Left Side - Background Image */}
        <div
          className="hidden md:block md:w-5/12 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${registerbg})` }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8 text-center z-10">
            <h2 className="text-2xl font-bold mb-3 drop-shadow-lg">Join Us</h2>
            <p className="text-sm text-white/80">
              Create an account and start making a positive impact.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-7/12 p-5 md:p-6 flex flex-col justify-center bg-black/40 backdrop-blur-md">
          <div className="text-center mb-3">
            <span className="meta-badge small inline-block mb-1.5">Register</span>
            <h2 className="premium-title text-xl font-bold text-white mb-1">
              Create Account
            </h2>
            <div
              className="mx-auto mb-2 w-12 h-0.5 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-end),var(--accent-start))",
              }}
            />
          </div>

          {/* Google Sign-in Button */}
          <button
            onClick={handleGoogleBtn}
            className="w-full mb-3 flex items-center justify-center gap-2 bg-white text-black py-2.5 rounded-xl hover:bg-gray-200 transition-all font-semibold shadow-md text-sm"
          >
            <FcGoogle size={18} />
            Sign up with Google
          </button>

          <div className="flex items-center gap-3 mb-3">
            <hr className="grow border-white/10" />
            <span className="text-gray-500 text-[10px] font-medium">OR</span>
            <hr className="grow border-white/10" />
          </div>

          {/* Form */}
          <form onSubmit={handleRegisterBtn} className="space-y-2.5">
            {/* Name */}
            <div className="relative group">
              <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-base" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full pl-10 px-3 py-2.5 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
                required
              />
            </div>

            {/* Email */}
            <div className="relative group">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-base" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full pl-10 px-3 py-2.5 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
                required
              />
            </div>

            {/* Photo URL */}
            <div className="relative group">
              <HiOutlinePhotograph className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-base" />
              <input
                type="text"
                name="photoUrl"
                placeholder="Profile Photo URL"
                className="w-full pl-10 px-3 py-2.5 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
                required
              />
            </div>

            {/* Password */}
            <div className="relative group">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-base" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full pl-10 pr-10 px-3 py-2.5 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
                required
              />
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-white transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <HiOutlineEyeOff size={16} /> : <HiOutlineEye size={16} />}
              </div>
            </div>

            {/* Re-enter Password */}
            <div className="relative group">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-base" />
              <input
                type={showRePassword ? "text" : "password"}
                name="rePassword"
                placeholder="Confirm Password"
                className="w-full pl-10 pr-10 px-3 py-2.5 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
                required
              />
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-white transition-colors"
                onClick={() => setShowRePassword(!showRePassword)}
              >
                {showRePassword ? <HiOutlineEyeOff size={16} /> : <HiOutlineEye size={16} />}
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="btn-liquid w-full py-2.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-green-500/20 mt-1"
            >
              Register
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-400 text-[11px] mt-2.5">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-green-400 hover:text-green-300 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div >
      </motion.div >
    </div >
  );
};

export default Register;
