import React from "react";
import { Link } from "react-router";
import allUtilitiesIcon from "../../assets/payBills_icon/All-utilities-icon-final.png";
import supportIcon from "../../assets/payBills_icon/support-icon -final.png";
import speedAndConvIcon from "../../assets/payBills_icon/speed-convenience-icon -final.png";
import trustIcon from "../../assets/payBills_icon/Trust-icon -final.png";
import { FaArrowRight } from "react-icons/fa6";

const OurService = () => {
  return (
    <div className="grid grid-cols-1  lg:grid-cols-2 items-center max-w-7xl p-6 md:px-20 md:py-20 lg:px-20 lg:py-20 bg-green-50">
      <div className="space-y-8 flex flex-col md:justify-center  lg:justify-center items-center md:items-start lg:items-start">
        <h2 className="text-2xl md:text-4xl lg:text-5xl leading-12 text-center font-[inter-font] md:text-start lg:text-start font-bold">
          <span className="text-green-500">Smart Banking </span> Solutions
          Designed for Your{" "}
          <span className="text-green-500">Everyday Needs</span>
        </h2>
        <p className="font-[inter-font] text-center md:text-start">
          Experience the easiest way to stay on top of your finances. From
          utility bills and credit cards to school fees and more—pay everything
          in one place, anytime, anywhere. Fast, secure, and built to simplify
          your life.
        </p>
        <div>
          <Link
            to={"/bills"}
            className=" px-20 py-4 text-lg rounded-full bg-green-600 text-white"
          >
            {" "}
            Pay Now
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 mt-4 md:grid-cols-2 gap-4 p-2">
        <div className="overflow-hidden text-center bg-base-50 rounded shadow-lg text-slate-500 shadow-slate-200">
          <div className="p-6 flex  items-center justify-center">
            <figure className="p-6 pb-0">
              <img
                className="w-20 h-16"
                src={allUtilitiesIcon}
                alt="utilities"
              />
            </figure>
            <h3 className="mb-4 text-lg font-[inter-font] font-semibold text-slate-700">
              All Utilities in One Place
            </h3>
          </div>
          <div>
            <p className="text-sm text-start font-[inter-font] p-4">
              Manage all your utility bills - electricity, gas , water, tuition,
              and credit cards - in one secure dashboard.
            </p>
            <div className="text-start p-4">
              <Link className="text-start flex items-center gap-2">
                See more
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
        <div className="overflow-hidden text-center hover:bg-green-50 rounded hover:shadow-xl text-slate-500 shadow-slate-200 md:transform md:translate-y-4 ">
          {/*  <!-- Body--> */}
          <div className="p-2 flex  items-center justify-center">
            <figure className="p-6 pb-0">
              <img className="w-18 h-20" src={trustIcon} alt="trust" />
            </figure>
            <h3 className="text-lg font-[inter-font] font-semibold text-slate-700">
              Trust & Security
            </h3>
          </div>
          <div>
            <p className="text-sm p-4 font-[inter-font] text-start">
              Bank-level encrypted transactions with PCI-DSS compliance,
              partnered directly with DESCO, Titas, and WASA. Pay the exact
              amount shown no hidden fees and earn cashback on eligible bills,
              with instant receipts for every payment
            </p>
            <div className="text-start p-4">
              <Link className="text-start flex items-center gap-2">
                See more
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
        <div className="overflow-hidden text-center hover:bg-green-50 rounded hover:shadow-xl text-slate-500 shadow-slate-200">
          {/*  <!-- Body--> */}
          <div className="p-6 flex items-center">
            <figure className="p-6 pb-0">
              <img className="w-20 h-16" src={speedAndConvIcon} alt="speed" />
            </figure>
            <h3 className="text-lg font-[inter-font] font-semibold text-slate-700">
              Speed & Convenience
            </h3>
          </div>
          <div>
            <p className="text-sm text-start font-[inter-font] p-4">
              Clear bills in under 30 seconds from any device, with auto-pay
              options and smart reminders to never miss due dates.
              Mobile-optimized for payments on-the-go.
            </p>
            <div className="text-start p-4">
              <Link className="text-start flex items-center gap-2">
                See more
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
        <div className="overflow-hidden text-center hover:bg-green-50 rounded hover:shadow-xl text-slate-500 shadow-slate-200 md:transform md:translate-4 mt-2 ">
          {/*  <!-- Body--> */}
          <div className="p-6 flex items-center">
            <figure className="p-6 pb-0">
              <img className="h-20 w-16" src={supportIcon} alt="" />
            </figure>
            <h3 className="text-lg font-medium text-slate-700">
              Localized Support
            </h3>
          </div>
          <div>
            <p className="p-4 text-sm font-[inter-font] text-start">
              24/7 assistance in Bengali and English via call, chat, or email.
              Your questions answered by real humans, anytime.
            </p>
            <div className="text-start p-4">
              <Link className="text-start flex items-center gap-2">
                See more
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurService;
