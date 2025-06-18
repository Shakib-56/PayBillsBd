import React from "react";
import logo from "../../assets/logo-3.png";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaSquareInstagram,
} from "react-icons/fa6";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <footer>
        {/* <!-- Main footer --> */}
        <div className="pt-16 pb-12 text-sm border-t border-slate-200 bg-green-200">
          <div className="container p-4 md:px-20 mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="col-span-2" aria-labelledby="footer-header">
                <a
                  id="WindUI-5-logo"
                  aria-label="WindUI logo"
                  aria-current="page"
                  className="flex items-center gap-2 mb-6 text-base font-medium leading-6 whitespace-nowrap text-slate-700 focus:outline-none"
                  href="javascript:void(0)"
                >
                  <img className="w-60" src={logo} alt="" />
                </a>
                <p className="font-[inter-font] text-lg text-gray-600">
                  Paybills BD is a secure and easy-to-use platform that lets you
                  pay all your utility bills—electricity, gas, water, internet,
                  and more—in one place. Enjoy fast, hassle-free payments
                  anytime, anywhere in Bangladesh.
                </p>
              </div>
              <div className="flex  flex-col text-gray-600 space-y-4">
                <h4 className="font-bold text-2xl">Information</h4>
                <Link to={"/"}>Home</Link>
                <Link to={"/bills"}>Bills</Link>
                <Link>My Profile</Link>
                <Link>Contact</Link>
              </div>
              <div className="flex  flex-col space-y-4">
                <h4 className="text-2xl text-gray-600 font-bold ">Social</h4>
                <div className="flex space-x-4">
                  <Link className="text-green-500">
                    <FaFacebook size={25} />
                  </Link>
                  <Link className="text-green-500">
                    <FaSquareInstagram size={25} />
                  </Link>
                  <Link
                    to={"https://www.linkedin.com/in/shakib-hossen-59773a339/"}
                    className="text-green-500"
                  >
                    <FaLinkedin size={25} />
                  </Link>
                  <Link
                    to={"https://github.com/Shakib-56"}
                    className="text-green-500"
                  >
                    <FaGithub size={25} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- Sub Footer --> */}
        <div className="py-4  font-[inter-font] text-gray-200 text-lg border-t border-slate-200 bg-green-600">
          <div className="container p-2 md:px-20 mx-auto">
            <div className="grid md:items-star  t lg:items-start lg:justify-evenly grid-cols-1 gap-1 md:grid-cols-2 ">
              <div className="text-center">
                Copyright © 2025 - All right reserved by PayBillsBd
              </div>
              <div>
                <ul className="flex  items-center justify-center md:justify-end  gap-2 lg:gap-4">
                  <Link to={"/privacy-policy"}>Privacy Policy</Link>
                  <Link to={"/terms-conditions"}>Terms Conditions</Link>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
