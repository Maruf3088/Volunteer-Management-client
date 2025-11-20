import React, { useContext, useState } from "react";
import registerbg from "../assets/register.jpg";
import {
  HiOutlineLockClosed,
  HiOutlineMail,
  HiOutlineUser,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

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
    <div className="md:bg-gray-50 min-h-screen flex items-center justify-center pt-16">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl bg-white md:shadow-2xl rounded-3xl overflow-hidden">

        {/* Left Side - Background Image */}
        <div
          className="hidden lg:block lg:w-1/2 bg-cover bg-center"
          style={{ backgroundImage: `url(${registerbg})` }}
        ></div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 text-center">
            Create Your Account
          </h2>

          <p className="text-center text-gray-500 mb-6">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
              Volunteer Access
            </span>
            <br />
            Enter your details to register
          </p>

          {/* Google Sign-in Button */}
          <button
            onClick={handleGoogleBtn}
            className="w-full mb-5 flex items-center justify-center gap-3 border border-gray-300 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium"
          >
            <FcGoogle size={22} />
            Sign in with Google
          </button>

          {/* Form */}
          <form onSubmit={handleRegisterBtn} className="space-y-4">

            {/* Name */}
            <div className="relative">
              <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full pl-10 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full pl-10 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
                required
              />
            </div>

            {/* Photo URL */}
            <input
              type="text"
              name="photoUrl"
              placeholder="Photo URL"
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
              required
            />

            {/* Password */}
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full pl-10 pr-10 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
                required
              />
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </div>
            </div>

            {/* Re-enter Password */}
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showRePassword ? "text" : "password"}
                name="rePassword"
                placeholder="Re-enter Password"
                className="w-full pl-10 pr-10 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
                required
              />
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                onClick={() => setShowRePassword(!showRePassword)}
              >
                {showRePassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-all font-semibold shadow-md hover:shadow-lg"
            >
              Register
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-500 text-sm mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-500 hover:underline font-medium">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
