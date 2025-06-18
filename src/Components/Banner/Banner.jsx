import React from "react";
import GlideSlider from "../GlidSlider/GlidSlider";
import { NavLink } from "react-router";
import LogoCarousal from "../GlidSlider/LogoCarousal";

const Banner = () => {
  return (
    <div className="grid bg-green-50 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mx-auto max-w-7xl md:px-20 lg:px-20 justify-self-start p-6 md:py-20 lg:py-20">
      <div className="space-y-4 order-2 lg:order-1 md:order-1 md:items-start lg:items-start flex flex-col items-center gap-4">
        <h2 className="font-[inter-font] text-center   md:text-start text-2xl md:text-4xl lg:text-5xl font-bold  space-y-2">
          The Best Choice for
          <span className="text-green-600"> Online Credit Card</span> &{" "}
          <span className="text-green-600">Utility Bill</span>
          <span className="ml-4">Payments</span>
        </h2>
        <p className="font-[inter-font] text-center md:text-start lg:text-start ">
          Pay all your monthly bills—credit cards, electricity, gas, water,
          internet, and more—in one secure platform. Fast, reliable, and
          stress-free. Stay organized and never miss a due date again.
        </p>
        <div>
          <NavLink className=" px-20 py-4 text-xl rounded-full bg-green-600 text-white">
            Pay Now
          </NavLink>
        </div>
      </div>
      <div className="order-1 lg:order-2 md:order-2 p-2">
        <GlideSlider></GlideSlider>
      </div>
    </div>
  );
};

export default Banner;
