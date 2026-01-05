import React from "react";
import Button from "./Button";

const LastHome = () => {
  return (
    <div className="h-screen px-10  bg-zinc-900 flex justify-center items-center flex-col gap-4">
      <h3 className="text-7xl font-cursive">art is Soul</h3>
      <h3 className="text-7xl">of the earth and life.</h3>
      <p className="text-md">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas,
        molestiae.
      </p>
      <Button title={"view store"} bgColor={"bg-white"} color={"text-black"} />
    </div>
  );
};

export default LastHome;
