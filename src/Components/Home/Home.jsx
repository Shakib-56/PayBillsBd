import React from "react";
import Banner from "../Banner/Banner";
import LogoCarousal from "../GlidSlider/LogoCarousal";
import OurService from "../OurService/OurService";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <LogoCarousal></LogoCarousal>
      <OurService></OurService>
    </div>
  );
};

export default Home;
