import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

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
    <div className="bg-base-100 shadow-sm fixed top-0 w-full z-50">
      <div className="navbar xl:container xl:mx-auto py-3">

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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h12M4 18h16" />
              </svg>
            </div>

            {/* Mobile dropdown menu */}
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/all-volunteer-post">All Volunteer Posts</NavLink></li>
            </ul>
          </div>

          {/* Logo */}
          <Link className="btn btn-ghost text-2xl font-bold text-green-500 tracking-wide">
            UnityServe
          </Link>
        </div>

        {/* RIGHT SIDE -> Main navigation + user */}
        <div className="navbar-end flex items-center gap-4">

          {/* Desktop menu beside profile */}
          <ul className="menu menu-horizontal px-1 gap-2 hidden lg:flex">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-green-500 font-semibold" : ""
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/all-volunteer-post"
                className={({ isActive }) =>
                  isActive ? "text-green-500 font-semibold" : ""
                }
              >
                All Volunteer Posts
              </NavLink>
            </li>
          </ul>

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
                className="menu menu-sm dropdown-content mt-3 z-1 shadow bg-base-100 rounded-box w-60 p-4"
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
            <div className="flex gap-2">
              <Link to="/login" className="btn btn-sm bg-green-400 text-white">
                Login
              </Link>
              <Link to="/register" className="btn btn-sm bg-blue-400 text-white">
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
