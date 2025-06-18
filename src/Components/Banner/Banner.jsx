import React from "react";
import GlideSlider from "../GlidSlider/GlidSlider";
import { NavLink } from "react-router";
import LogoCarousal from "../GlidSlider/LogoCarousal";

const Banner = () => {
  return (
    <div className="grid bg-green-50 grid-cols-2 mx-auto max-w-7xl px-20 justify-self-start py-20">
      <div className="space-y-4 flex flex-col gap-4">
        <h2 className="font-[inter-font] text-5xl font-bold  space-y-2">
          The Best Choice for
          <span className="text-green-600"> Online Credit Card</span> &{" "}
          <span className="text-green-600">Utility Bill</span>
          <span className="ml-4">Payments</span>
        </h2>
        <p className="font-[inter-font]">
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
      <div>
        <GlideSlider></GlideSlider>
      </div>
    </div>
  );
};

export default Banner;
