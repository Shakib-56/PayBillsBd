import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import logo from "../../assets/logo-3.png";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";
import { FaSignOutAlt } from "react-icons/fa";
import UserMenu from "../UserMenue/UserMenu";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          title: "Sign out successful!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        navigate("/login");
      })
      .catch((error) => {});
  };
  const linkClass = ({ isActive }) => {
    return isActive
      ? "bg-green-800 text-gray-200  px-3 rounded"
      : " hover:bg-green-200";
  };
  //
  const links = (
    <>
      {!user ? (
        <>
          <li>
            <NavLink className={linkClass} to={"/"}>
              Home
            </NavLink>
          </li>
        </>
      ) : (
        <>
          <li>
            <NavLink className={linkClass} to={"/"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to={"/bills"}>
              Bills
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to={"/my-profile"}>
              MyProfile
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div>
      <div className="navbar max-w-7xl lg:px-20 mx-auto bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <NavLink to={"/"}>
            <img className="w-60 min-h-auto" src={logo} alt="" />
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-4">{links}</ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <>
              <div className="flex gap-4">
                <UserMenu></UserMenu>
                <button
                  onClick={handleSignOut}
                  className="w-full py-1 px-3 lg:block hidden text-gray-200 bg-green-800 hover:bg-green-600 rounded"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <ul className="menu menu-horizontal px-1 space-x-2">
                <li>
                  <NavLink
                    className={`${linkClass} bg-green-800`}
                    to={"/login"}
                  >
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={`${linkClass} bg-green-800`}
                    to={"/register"}
                  >
                    Register
                  </NavLink>
                </li>
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
