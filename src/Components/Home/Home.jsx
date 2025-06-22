import React from "react";
import Banner from "../Banner/Banner";
import LogoCarousal from "../GlidSlider/LogoCarousal";
import OurService from "../OurService/OurService";
import Newsletter from "../NewsLetter/Newsletter";
import UtilityCards from "../UtilityCards/UtilityCards";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <LogoCarousal></LogoCarousal>
      <OurService></OurService>
      <UtilityCards></UtilityCards>
      <Newsletter></Newsletter>
    </div>
  );
};

export default Home;
