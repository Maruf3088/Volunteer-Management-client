import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { ThemeContext } from "../provider/ThemeProvider";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogOut = () => {
    signOutUser();
  };

  const modernLogout = () => {
    toast((t) => (
      <div className="flex gap-3 items-center">
        <p className="font-medium">Are you sure?</p>
        <div className="flex gap-2">
          <button
            className="btn btn-sm bg-red-500 text-white"
            onClick={() => {
              handleLogOut();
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

  return (
    <div className="fixed z-50 floating-nav glass-ultra rounded-full mt-2 mx-auto left-0 right-0 max-w-7xl px-6 py-2 transition-all duration-300">
      <div className="navbar p-0 min-h-0">
        {/* LEFT */}
        <div className="navbar-start">
          {/* Mobile menu */}
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h12M4 18h16"
                />
              </svg>
            </div>

            {/* Mobile dropdown menu */}
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-50 p-3 glass-pro rounded-box w-52 shadow-lg"
            >
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/all-volunteer-post">All Volunteer Posts</NavLink>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <Link className="btn btn-ghost text-2xl font-bold tracking-wide bg-linear-to-r from-green-400 to-teal-300 bg-clip-text text-transparent">
            UnityServe
          </Link>
        </div>

        {/* RIGHT SIDE -> Main navigation + user */}
        <div className="navbar-end flex items-center gap-3">
          {/* Desktop menu beside profile */}
          <ul className="menu menu-horizontal px-1 gap-4 hidden lg:flex items-center">
            <li className="list-none">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                    ? "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg font-semibold bg-linear-to-r from-green-400 to-teal-300 bg-clip-text text-transparent"
                    : "bg-black/5 backdrop-blur-sm border border-white/10 text-base-content hover:bg-white/15 hover:border-white/30 hover:shadow-md"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="list-none">
              <NavLink
                to="/all-volunteer-post"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                    ? "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg font-semibold bg-linear-to-r from-green-400 to-teal-300 bg-clip-text text-transparent"
                    : "bg-black/5 backdrop-blur-sm border border-white/10 text-base-content hover:bg-white/15 hover:border-white/30 hover:shadow-md"
                  }`
                }
              >
                All Volunteer Posts
              </NavLink>
            </li>
          </ul>

          {/* Theme toggle - animated toggle switch */}
          <div className="flex items-center">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="relative w-[60px] h-[30px] rounded-full bg-black/20 backdrop-blur-md border border-white/20 shadow-lg cursor-pointer flex items-center px-1 transition-all duration-300 hover:border-white/30"
              style={{
                justifyContent: theme === "dark" ? "flex-end" : "flex-start",
              }}
              title={theme === "dark" ? "Switch to light" : "Switch to dark"}
            >
              <motion.div
                layout
                transition={{
                  type: "spring",
                  stiffness: 700,
                  damping: 30,
                }}
                className="w-[22px] h-[22px] rounded-full bg-gradient-to-br from-green-400 to-teal-300 shadow-md flex items-center justify-center"
              >
                {theme === "dark" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 1010.586 10.586z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM15.657 4.343a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM15.657 15.657a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM4.343 15.657a1 1 0 010-1.414l.707-.707a1 1 0 111.414 1.414l-.707.707a1 1 0 01-1.414 0zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zM4.343 4.343a1 1 0 011.414 0L6.464 5.05A1 1 0 115.05 6.464L4.343 5.757a1 1 0 010-1.414z" />
                  </svg>
                )}
              </motion.div>
            </button>
          </div>

          {/* USER DROPDOWN */}
          {user ? (
            <div className="dropdown dropdown-end">
              {/* Avatar */}
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full ring ring-green-300 ring-offset-base-100 ring-offset-2">
                  <img
                    src={
                      user.photoURL ||
                      "https://i.ibb.co/YQh1k7G/default-avatar.png"
                    }
                    alt="user"
                  />
                </div>
              </div>

              {/* Dropdown */}
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-50 shadow-lg glass-pro rounded-box w-60 p-4"
              >
                {/* Name + Email */}
                <div className="mb-2 pb-2 border-b">
                  <h1 className="font-bold">{user.displayName}</h1>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>

                <li>
                  <NavLink to="/my-profile">Profile</NavLink>
                </li>

                <li>
                  <NavLink to="/add-volunteer-post">Add Volunteer Post</NavLink>
                </li>

                <li>
                  <NavLink to="/my-volunteer-posts">Manage My Posts</NavLink>
                </li>

                <li>
                  <button
                    onClick={modernLogout}
                    className="text-red-500 font-semibold"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            /* LOGIN REGISTER BUTTONS */
            <div className="flex gap-3 items-center">
              <Link
                to="/login"
                className="btn btn-sm btn-liquid px-6 rounded-full"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-sm btn-liquid px-6 rounded-full"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
