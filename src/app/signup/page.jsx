"use client";

import Link from "next/link";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4 sm:px-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 w-full max-w-md">
        
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-5 sm:mb-6">
          Sign Up
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-3 sm:px-4 py-2 border rounded-lg text-sm sm:text-base"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 sm:px-4 py-2 border rounded-lg text-sm sm:text-base"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-3 sm:px-4 py-2 border rounded-lg text-sm sm:text-base"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-3 sm:px-4 py-2 border rounded-lg text-sm sm:text-base"
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm sm:text-base hover:bg-blue-700 transition">
            Sign Up
          </button>
        </form>

        <p className="text-xs sm:text-sm text-center mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}