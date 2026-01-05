import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import LastHome from "../components/CTA";
import Stats from "../components/Stats";

const Home = () => {
  return (
    <div className="font-roboto text-white max-w-max m-auto">
      <Hero />
      <About />
      <Stats />
      <LastHome />
    </div>
  );
};

export default Home;
