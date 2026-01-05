import React from "react";

const Footer = () => {
  return (
    <div className=" bg-zinc-800 text-white">
      <div className="top flex justify-between items-center px-4 py-3">
        <h1 className="text-2xl font-cursive font-bold ">Metal.</h1>
        <div className="flex gap-3">
          <p className="text-xl bg-amber-50 px-1 text-gray-700 rounded-full active:scale-95 cursor-pointer hover:text-amber-400">
            <i class="ri-instagram-line"></i>
          </p>
          <p className="text-xl bg-amber-50 px-1 text-gray-700 rounded-full active:scale-95 cursor-pointer hover:text-amber-400">
            <i class="ri-facebook-line"></i>
          </p>
          <p className="text-xl bg-amber-50 px-1 text-gray-700 rounded-full active:scale-95 cursor-pointer hover:text-amber-400">
            <i class="ri-twitter-line"></i>
          </p>
        </div>
      </div>
      <div className="bottom bg-zinc-900 text-center py-4 text-sm capitalize">
        <p>All &copy; copyright reserved by metal. and Ritik</p>
      </div>
    </div>
  );
};

export default Footer;
