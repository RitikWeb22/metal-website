import React from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button";

const Navbar = () => {
  return (
    <div className="bg-zinc-800/80 h-fit fixed w-full  z-100 text-white flex justify-between items-center py-3 px-10">
      <h1 className="text-2xl font-semibold tracking-wide font-cursive">
        Metal.
      </h1>
      <div className="lg:flex hidden  gap-10 items-center">
        <NavLink
          className={`text-sm text-gray-300 
            isActive ? "active" : "not-active"
          `}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={`text-sm text-gray-300 
            isActive ? "active" : "not-active"
          `}
          to="/blog"
        >
          Blog
        </NavLink>
        <NavLink
          className={`text-sm text-gray-300 
            isActive ? "active" : "not-active"
          `}
          to="/feature"
        >
          Feature
        </NavLink>
        <NavLink
          className={`text-sm text-gray-300 
            isActive ? "active" : "not-active"
          `}
          to="/store"
        >
          Store
        </NavLink>
        <Button
          title={"Register"}
          bgColor="bg-white"
          color="text-black"
          link={"register"}
        />
      </div>
    </div>
  );
};

export default Navbar;
