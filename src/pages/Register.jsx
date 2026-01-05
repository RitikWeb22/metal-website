import React from "react";
import registerImage from "../assets/bghero.png";

const Register = () => {
  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-6 py-20 max-w-max m-auto">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden">
        {/* IMAGE SECTION */}
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-yellow-400/10 to-transparent">
          <img
            src={registerImage}
            alt="Register Illustration"
            className="w-3/4 object-contain drop-shadow-amber-400/30 drop-shadow-2xl"
          />
        </div>

        {/* FORM SECTION */}
        <div className="p-10 md:p-14 flex flex-col justify-center">
          <h1 className="text-3xl font-semibold text-white mb-2">
            Create your account
          </h1>
          <p className="text-gray-400 mb-8">
            Join the creative space and explore unreal experiences.
          </p>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400/60"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400/60"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400/60"
            />

            <button
              type="submit"
              className="w-full bg-yellow-400 text-black font-medium py-3 rounded-xl hover:scale-[1.02] transition"
            >
              Register
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?{" "}
            <span className="text-yellow-400 cursor-pointer hover:underline">
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
