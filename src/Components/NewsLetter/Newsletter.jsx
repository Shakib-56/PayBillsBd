import React from "react";
import { IoIosSend } from "react-icons/io";
import bgNewsLetter from "../../assets/bg4-newsLetter.png";

const Newsletter = () => {
  return (
    <div className="max-w-7xl p-4 md:px-20  bg-green-50 bg-opacity-30	  md:py-10">
      <div
        className=" py-20  bg-green-200 rounded-4xl   mx-auto  bg-cover bg-no-repeat bg-blend-darken "
        style={{ backgroundImage: `url(${bgNewsLetter})` }}
      >
        <div className="text-center max-w-7xl md:px-20 mx-auto space-y-4">
          <h2 className="text-gary text-xl md:text-4xl font-bold font-[inter-font]">
            Subscribe <span className="text-green-800">Newsletter</span>{" "}
          </h2>
          <p className="font-[inter-font] text-gray-600 text-lg text-center p-1">
            Subscribe to our newsletter and never miss out on updates, exclusive
            offers, or important announcements. Simply enter your message or
            email address and click Register to stay connected with us.
          </p>
        </div>
        <form className="p-2 md:p-6 ">
          <div className="relative bg-white shadow md:max-w-4xl mx-auto p-6 rounded-4xl">
            <input
              className="w-full outline-none"
              type="text"
              name=""
              id=""
              placeholder="Your message"
            />
            <div>
              <button className="bg-green-600 absolute right-1 top-1 p-4 md:px-10 md:py-4 rounded-4xl text-xl text-white flex items-center gap-2">
                {" "}
                <IoIosSend size={25} />
                Register
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
