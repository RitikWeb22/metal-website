import React from "react";
import butterfly from "../assets/butterfly.png";
const Stats = () => {
  return (
    <div className="h-screen w-full bg-zinc-900 flex flex-col justify-center items-center gap-4 py-5 px-10">
      <h3 className="text-6xl font-cursive">Art is not real</h3>
      <h3 className="text-4xl font-semibold">and you need something unreal.</h3>
      <p className="text-md relative z-20 lg:w-100 w-full">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores culpa
        distinctio laboriosam iste porro?
      </p>
      <div className="card lg:w-1/2 lg:h-1/3 h-full w-full bg-zinc-800 mt-4 rounded-4xl  flex relative">
        <div className="left px-5 py-7">
          <p className="lg:w-110 w-full text-md  text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero ut
            quaerat inventore doloribus quas in quam, cupiditate minima ducimus
            atque similique, suscipit soluta, dolorem voluptatum ex odio saepe
            esse. Minus.
          </p>
          <h5 className="text-md font-cursive pt-2 text-amber-400">Ritik</h5>
        </div>
        <div className="right">
          <img
            src={butterfly}
            alt=""
            className="absolute w-60 -top-30 -right-20 rotate-5 drop-shadow-xl drop-shadow-pink-100/20 hidden lg:block"
          />
        </div>
      </div>
    </div>
  );
};

export default Stats;
