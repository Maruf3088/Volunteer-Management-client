import React, { useContext, useState } from "react";
import loginbg from "../assets/login.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Login = () => {
  const { signInWithGoogle, signInUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const handleGoogleBtn = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("Login successful via Google");
        navigate(location.state?.from || "/");
      })
      .catch((error) => toast.error(error.message));
  };

  const handLoginBtn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then(() => {
        toast.success("Login successful");
        navigate(location.state?.from || "/");
      })
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="pt-16 md:bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white md:shadow-2xl rounded-3xl overflow-hidden">
        
        {/* Left Side - Background Image */}
        <div
          className="hidden lg:block md:w-1/2 bg-cover bg-center"
          style={{ backgroundImage: `url(${loginbg})` }}
        ></div>

        {/* Right Side - Form */}
        <div className="w-full md:w-[50%] p-10 sm:p-12 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-4 text-center">
            Login to Your Account
          </h2>

          <p className="text-center text-gray-500 mb-6 ">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
              Volunteer Access
            </span>
            <br />
            Enter your credentials to continue
          </p>

          <form onSubmit={handLoginBtn} className="space-y-5">
            {/* Email Input */}
            <div className="relative">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full pl-12 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
              />
            </div>

            {/* Password Input with Eye Toggle */}
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                className="w-full pl-12 pr-12 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link to="#" className="text-blue-500 text-sm hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-all font-semibold shadow-md hover:shadow-lg"
            >
              Login
            </button>

            {/* OR Divider */}
            <div className="flex items-center gap-2 my-4">
              <hr className="grow border-gray-300" />
              <span className="text-gray-400 text-sm">OR</span>
              <hr className="grow border-gray-300" />
            </div>

            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleBtn}
              className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition font-medium"
            >
              <FcGoogle size={22} />
              Sign in with Google
            </button>

            {/* Register Link */}
            <p className="text-center text-gray-500 text-sm mt-2">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-500 hover:underline font-medium">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
