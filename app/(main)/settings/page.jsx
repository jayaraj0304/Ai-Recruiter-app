"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/services/supabaseClient";
import { useTheme } from "@/app/provider";

export default function Settings() {
  const router = useRouter();
  const { isDark } = useTheme();
  
  const [user, setUser] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
  });
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut(); // Properly clear Supabase session
    localStorage.removeItem("authToken"); // (optional) Clear any custom token
    router.push("/auth"); // Redirect to login page
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate profile update
    setTimeout(() => {
      alert("Profile updated successfully!");
      setLoading(false);
    }, 1000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate password change
    setTimeout(() => {
      alert("Password changed successfully!");
      setPassword("");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className={`min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className={`max-w-4xl mx-auto p-8 rounded-xl shadow-md transition-colors ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'
      }`}>
        <h1 className={`text-2xl font-bold mb-6 transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Settings
        </h1>

        {/* Profile Section */}
        <div className="mb-8">
          <h2 className={`text-lg font-semibold mb-4 transition-colors ${
            isDark ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Profile
          </h2>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label htmlFor="name" className={`block text-sm font-medium transition-colors ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className={`mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className={`block text-sm font-medium transition-colors ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className={`mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <button
              type="submit"
              className={`w-full py-2 px-4 font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
                loading
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
              } text-white ${
                isDark ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'
              }`}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>

        {/* Password Section */}
        <div className="mb-8">
          <h2 className={`text-lg font-semibold mb-4 transition-colors ${
            isDark ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Change Password
          </h2>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label htmlFor="password" className={`block text-sm font-medium transition-colors ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                New Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <button
              type="submit"
              className={`w-full py-2 px-4 font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
                loading
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
              } text-white ${
                isDark ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'
              }`}
              disabled={loading}
            >
              {loading ? "Changing..." : "Change Password"}
            </button>
          </form>
        </div>

        {/* Logout Section */}
        <div className="text-right">
          <button
            onClick={handleLogout}
            className={`cursor-pointer py-2 px-4 font-medium rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors ${
              isDark 
                ? 'bg-red-600 hover:bg-red-700 focus:ring-offset-gray-800' 
                : 'bg-red-600 hover:bg-red-700 focus:ring-offset-white'
            } text-white`}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}