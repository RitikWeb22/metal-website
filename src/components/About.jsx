import React from "react";
import aboutbg from "../assets/aboutbg.png";
import Button from "./Button";
const About = () => {
  return (
    <div className="h-screen bg-zinc-900 flex justify-between flex-col lg:flex-row ">
      <div className="left-about lg:w-[30%] w-full relative bg-zinc-800 h-full">
        <img
          src={aboutbg}
          alt="about-img"
          className="absolute top-1/4 lg:left-1/2 left-1/3 lg:w-full  w-50 drop-shadow-xl drop-shadow-pink-300/20"
        />
      </div>
      <div className="right-about w-[50%] flex flex-col justify-center gap-3">
        <h3 className="text-4xl font-cursive ">it's real</h3>
        <h3 className="text-4xl font-semibold ">belive or not.</h3>
        <p className="text-gray-400 text-sm pr-20">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ea ullam
          sequi error cupiditate dignissimos recusandae placeat impedit
          repudiandae mollitia, soluta, consequatur accusamus porro iste natus
          dolor velit illum nisi.
        </p>
        <div className="mt-5">
          <Button
            title={"view Gallery"}
            bgColor={"bg-white"}
            color={"text-black"}
          />
        </div>
      </div>
    </div>
  );
};

export default About;
