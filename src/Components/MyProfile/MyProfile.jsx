import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { RiUserSettingsFill } from "react-icons/ri";
import { Link } from "react-router";
import { FaWrench } from "react-icons/fa6";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="max-w-5xl px-4 py-4 md:px-20 md:py-10 mx-auto rounded-lg bg-green-50 border-1 border-green-400 shadow-sm my-10">
      <div className="grid gap-2 my-4  md:justify-center md:items-center grid-cols-1 md:grid-cols-3">
        <div>
          <img
            className="h-48  w-48 rounded-full border-2 shadow-2xl border-green-600 object-cover"
            src={user.photoURL}
            alt=""
          />
        </div>
        <div className="md:col-span-2 flex flex-col  gap-2 md:justify-center font-[inter-font]">
          <h2 className="text-4xl text-gray-700">{user.displayName}</h2>
          <p className="font-[inter-font] text-gray-600">Email: {user.email}</p>
          <Link
            to={"/update-profile"}
            className="bg-green-600 max-w-full btn px-4 py-2 flex rounded-xl font-[inter-font] gap-1 spa text-lg items-center text-gray-200"
          >
            {" "}
            <FaWrench size={25} />
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
