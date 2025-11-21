import React, { useContext, useState } from "react";
import loginbg from "../assets/login.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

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
    <div className="min-h-screen flex items-center justify-center bg-black px-4 pt-24 pb-8 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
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
          style={{ backgroundImage: `url(${loginbg})` }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8 text-center z-10">
            <h2 className="text-2xl font-bold mb-3 drop-shadow-lg">Welcome Back!</h2>
            <p className="text-sm text-white/80">
              Sign in to continue your journey.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-7/12 p-8 md:p-10 flex flex-col justify-center bg-black/40 backdrop-blur-md">
          <div className="text-center mb-6">
            <span className="meta-badge small inline-block mb-2">Access</span>
            <h2 className="premium-title text-2xl font-bold text-white mb-1">
              Login
            </h2>
            <div
              className="mx-auto mb-3 w-16 h-1 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-end),var(--accent-start))",
              }}
            />
          </div>

          <form onSubmit={handLoginBtn} className="space-y-4">
            {/* Email Input */}
            <div className="relative group">
              <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-lg" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="w-full pl-11 px-4 py-3 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
              />
            </div>

            {/* Password Input with Eye Toggle */}
            <div className="relative group">
              <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors text-lg" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                className="w-full pl-11 pr-11 px-4 py-3 bg-neutral-900/80 text-white placeholder-gray-600 border border-white/5 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={18} />
                ) : (
                  <AiOutlineEye size={18} />
                )}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link to="#" className="text-xs text-gray-400 hover:text-green-400 transition-colors">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn-liquid w-full py-3 rounded-xl font-bold text-base shadow-lg hover:shadow-green-500/20"
            >
              Login
            </button>

            {/* OR Divider */}
            <div className="flex items-center gap-3 my-4">
              <hr className="grow border-white/10" />
              <span className="text-gray-500 text-xs font-medium">OR</span>
              <hr className="grow border-white/10" />
            </div>

            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleBtn}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black rounded-xl hover:bg-gray-200 transition-all font-semibold shadow-md text-sm"
            >
              <FcGoogle size={20} />
              Sign in with Google
            </button>

            {/* Register Link */}
            <p className="text-center text-gray-400 text-xs mt-4">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-green-400 hover:text-green-300 font-semibold hover:underline"
              >
                Sign Up Now
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
