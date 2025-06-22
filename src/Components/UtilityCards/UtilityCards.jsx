import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import UtilityCard from "./UtilityCard";

const UtilityCards = () => {
  const [utilitiCards, setUtilityCards] = useState([]);
  const threeUtilityCard = utilitiCards.slice(0, 3);
  useEffect(() => {
    fetch("/bills.json")
      .then((res) => res.json())
      .then((data) => setUtilityCards(data));
  }, []);
  return (
    <div className="bg-green-50 max-w-7xl md:px-10 lg:px-20 ">
      <div className="text-center">
        <h2 className="font-[inter-font] text-3xl md:text-5xl p-4">
          The <span className="text-green-600"> Utility Card Option</span>
        </h2>
      </div>
      <div className="grid max-7xl px-3 mx-auto md:py-6 grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6">
        {threeUtilityCard.map((utilityCard) => (
          <UtilityCard
            key={utilityCard.id}
            utilityCard={utilityCard}
          ></UtilityCard>
        ))}
      </div>
    </div>
  );
};

export default UtilityCards;
