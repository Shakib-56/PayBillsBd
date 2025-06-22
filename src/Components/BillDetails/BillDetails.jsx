import React, { useContext } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";
import utiLityDetails from "../../assets/bg-bills2.png";

function BillDetails() {
  const bill = useLoaderData();
  const navigate = useNavigate();
  const { balence, setBalence } = useContext(AuthContext);

  if (!bill) {
    return (
      <div className="text-center py-10 text-red-500 font-semibold">
        ❌ Bill not found.
      </div>
    );
  }

  const handlePay = () => {
    const amount = parseInt(bill.amount);
    if (balence >= amount) {
      const newBal = balence - amount;
      setBalence(newBal);
      localStorage.setItem("userBalance", newBal);
      Swal.fire("Success", "Bill paid successfully!", "success");
      navigate("/bills");
    } else {
      Swal.fire("Error", "Insufficient balance!", "error");
    }
  };

  return (
    <div>
      <div
        className="h-[500px] bg-no-repeat flex items-center bg-green-200 bg-blend-overlay justify-center bg-center"
        style={{ backgroundImage: `url(${utiLityDetails})` }}
      >
        <h2 className="font-bold font-[inter-font] text-5xl text-center">
          View Your <span className="text-green-600">Bill Details</span>
        </h2>
      </div>
      <div className="max-w-7xl px-20 mx-auto">
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-6 my-10 p-5  mx-auto  border border-green-600 bg-green-50 shadow rounded">
          <div className="relative flex justify-center items-center bg-gray-100 rounded p-6">
            <img src={bill.icon} alt={bill.bill_type} className="w-32 h-32" />
            <img
              src={bill.icon}
              alt="small icon"
              className="w-10 h-10 absolute bottom-4 right-4 opacity-60"
            />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold">{bill.organization}</h2>
            <p className="capitalize">Bill Type: {bill.bill_type}</p>
            <p>Amount: ৳ {bill.amount}</p>
            <p>Due Date: {new Date(bill["due-date"]).toLocaleDateString()}</p>
            <button
              onClick={handlePay}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Pay Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillDetails;
