import React from "react";
import Button from "./Button";
import bghero from "../assets/bghero.png";
const Hero = () => {
  return (
    <div className="h-screen bg-zinc-900 text-white px-10 flex justify-between flex-col-reverse lg:flex-row ">
      <div className="left flex flex-col justify-evenly pt-20 h-full w-full lg:w-[50%] ">
        <div className="top flex flex-col gap-3">
          <div className="badge w-fit border-gray-600 border-dotted  border-2 flex text-xs gap-2 py-2 rounded-2xl px-3 items-center">
            <p className="new bg-gray-500 px-4 text-xs py-1 rounded-2xl">New</p>
            <p>Flat 40% off for New Users</p>
          </div>
          <h3 className="text-3xl font-roboto">anything can be made</h3>
          <h3 className="text-8xl font-roboto">
            with <span className="text-7xl italic font-cursive">anything.</span>
          </h3>
          <p className="text-sm w-80 text-gray-400 pt-3">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint in
            nostrum suscipit distinctio? Possimus, necessitatibus.
          </p>
          <div className="btn flex gap-5 mt-4">
            <Button
              title={"view store"}
              bgColor="bg-white"
              color="text-black"
              link={"store"}
            />
            <Button
              title={"explore."}
              bgColor="bg-zinc-900"
              color="text-white"
              link={"feature"}
            />
          </div>
        </div>
        <div className="bottom flex gap-3  justify-between items-center w-full lg:w-[60%]">
          <div className="course border-r text-center border-r-white  w-[30%] px-3 py-1">
            <p className="text-2xl font-sans font-semibold">240</p>
            <p className="text-sm pt-2 text-gray-400">Courses</p>
          </div>
          <div className="course border-r text-center border-r-white  w-[30%] px-3 py-1">
            <p className="text-2xl font-sans font-semibold">200K</p>
            <p className="text-sm pt-2 text-gray-400">Pratitioners</p>
          </div>
          <div className="course text-center w-[30%] px-3 py-1">
            <p className="text-2xl font-sans font-semibold">240</p>
            <p className="text-sm pt-2 text-gray-400">Instructors</p>
          </div>
        </div>
      </div>
      <div className="right pt-10 overflow-hidden w-[60%]  ">
        <img
          src={bghero}
          alt="bghero"
          className="w-full h-full object-contain  object-center drop-shadow-2xl drop-shadow-pink-300/20 -rotate-30 mt-8 "
        />
      </div>
    </div>
  );
};

export default Hero;
