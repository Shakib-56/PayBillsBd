import React from "react";

const UtilityCard = ({ utilityCard }) => {
  return (
    <div className="card  p-2 bg-base-100 w-88 border-1 border-green-600 hover:shadow-2xl hover:bg-white">
      <figure className="md:px-6 md:pt-10">
        <img
          src={utilityCard.icon}
          alt="Shoes"
          className="rounded-xl w-full h-[200px] object-cover bg-white"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title font-[inter-font]">
          {utilityCard.organization}
        </h2>
        <p className="font-[inter-font] border-b-1 border-green-600">
          {utilityCard.description}
        </p>
        <div className="card-actions flex flex-col relative">
          <div className="text-center">
            <p>
              {" "}
              <strong>Amount:</strong> {utilityCard.amount} BDT
            </p>
            <p>
              {" "}
              <strong> Bill Type: </strong>
              {utilityCard.bill_type}
            </p>
          </div>
          <div>
            <button className="btn  btn-primary absolute right-2 rounded-full w-full bg-green-600  border-none hover:transform hover:-translate-y-1">
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UtilityCard;
