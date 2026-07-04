"use client";

import Link from "next/link";

export default function Login() {
  return (
    <div className="min-h-screen flex bg-gray-200">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 2xl:w-[40%] items-center justify-center bg-blue-600 text-white">
        <div className="text-center px-10 xl:px-20">
          <h1 className="text-3xl xl:text-5xl 2xl:text-7xl font-bold mb-4">
            Welcome Back 👋
          </h1>
          <p className="text-base xl:text-lg 2xl:text-2xl opacity-90">
            Login to access your dashboard and continue your journey.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 2xl:w-[60%] items-center justify-center px-4">

        <div
          className="
          w-full
          max-w-[280px]
          sm:max-w-sm
          md:max-w-md
          lg:max-w-lg
          xl:max-w-xl
          2xl:max-w-5xl   /* 🔥 BIGGER FOR 4K */

          bg-white
          shadow-xl
          rounded-2xl

          p-4 sm:p-6 md:p-8 lg:p-10 2xl:p-16
        "
        >

          {/* TITLE */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl 2xl:text-5xl font-bold text-center mb-6">
            Login
          </h2>

          <form className="space-y-4 md:space-y-6">

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 md:py-3 2xl:py-5 border rounded-lg text-sm sm:text-base md:text-lg 2xl:text-2xl focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 md:py-3 2xl:py-5 border rounded-lg text-sm sm:text-base md:text-lg 2xl:text-2xl focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button className="w-full bg-blue-600 text-white py-2 md:py-3 2xl:py-5 text-sm sm:text-base md:text-lg 2xl:text-2xl rounded-lg hover:bg-blue-700 transition">
              Login
            </button>
          </form>

          <p className="text-sm md:text-base 2xl:text-xl text-center mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}