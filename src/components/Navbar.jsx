import React from "react";
import logo from "../../src/assets/logo.png";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="w-full bg-white text-gray-800 sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Left Logo */}
                    <div className="flex items-center space-x-2">
                        <img src={logo} alt="Logo" width={30} />
                        <span className="text-xl font-bold text-gray-900">React CRUD</span>
                    </div>

                    {/* Right Buttons */}
                    <div className="flex items-center gap-4">

                        {/* Username */}
                        <div className="flex items-center gap-2 text-gray-700">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="size-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                                />
                            </svg>

                            <span className="text-md font-medium">
                                {user?.username}
                            </span>
                        </div>

                        {/* Add New Post */}
                        <Link
                            to="/postform"
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm 
                         font-semibold hover:bg-blue-600 transition"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>

                        </Link>

                        {/* Logout */}
                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm 
                         font-semibold hover:bg-red-600 transition"
                        >
                            Logout
                        </button>

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
