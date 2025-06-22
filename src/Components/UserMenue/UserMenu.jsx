import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import Loading from "../Loader/Loading";

const UserMenu = () => {
  const { user, signOutUser, balence } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigation = useNavigate();
  if (!user) return null;

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          title: "Sign out successful!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        navigation("/login");
      })
      .catch((error) => {});
  };

  return (
    <div className="relative">
      <div
        onClick={() => setOpen(!open)}
        className="flex w-16 h-16 items-center gap-1 cursor-pointer"
      >
        <img
          src={user.photoURL || "https://i.ibb.co/2M0L4LF/user.png"}
          alt="Profile"
          className="w-12 h-12  object-cover  rounded-full border "
        />
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-md z-50 p-4 space-y-2">
          <p className="font-semibold">
            {user.displayName || (
              <>
                <Loading></Loading>
              </>
            )}
          </p>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p>Balance:{balence} Tk</p>
          <button
            onClick={handleSignOut}
            className="w-full py-1 px-3 text-gray-200 bg-green-800 hover:bg-green-600 rounded"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
