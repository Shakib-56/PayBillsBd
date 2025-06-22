import React from "react";
import { useLoaderData } from "react-router";
import { Link } from "react-router";
import utiLityBg from "../../assets/bg-bills2.png";
const Bills = () => {
  const bills = useLoaderData();

  return (
    <div className="max-w-7xl">
      <div
        className="w-full text-center flex items-center justify-center bg-green-200 bg-blend-overlay   h-[480px] bg-no-repeat bg-center object-contain"
        style={{ backgroundImage: `url(${utiLityBg})` }}
      >
        <h1 className="font-bold font-[inter-font] text-5xl text-center">
          All Your <span className="text-green-600">Utility Bills</span> in One
          Place
        </h1>
      </div>
      <div className=" md:px-20  my-10 mx-auto font-[inter-font]">
        <div className="grid   grid-cols-1 gap-4 ">
          {bills.map((bill) => (
            <div className=" px-4 md:px-20 lg:px-20  max-auto">
              <div
                key={bill.id}
                className="md:max-w-5xl  py-4 max-auto border border-green-600 rounded-lg  shadow-sm bg-white hover:bg-green-100 hover:shadow-md   transition grid grid-cols-2 items-center"
              >
                <img
                  src={bill.icon}
                  alt={bill.bill_type}
                  className="w-full max-h-32 p-2 object-contain  mr-4"
                />
                <div>
                  <h2 className="font-bold text-gray-600 text-lg uppercase">
                    {bill.organization}
                  </h2>
                  <p className="capitalize font-bold ">{bill.bill_type}</p>
                  <p className="text-sm text-red-500">
                    Due: {new Date(bill.due_date).toLocaleDateString()}
                  </p>
                  <p className="text-green-600 font-bold">৳ {bill.amount}</p>
                  <Link to={`/bills/${bill.id}`}>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                      Pay Bill
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bills;
