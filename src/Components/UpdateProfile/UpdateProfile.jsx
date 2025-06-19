import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../../Authentication/firebase.init";

function UpdateProfile() {
  const { user, setUser } = useContext(AuthContext);
  const navigation = useNavigate();

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    try {
      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photo,
      });

      // Reload user from Firebase
      await auth.currentUser.reload();
      const updatedUser = auth.currentUser;

      // Update Context
      setUser(updatedUser);

      // Show success alert
      Swal.fire({
        title: `Profile successfully updated`,
        icon: "success",
      });

      navigation("/my-profile");
    } catch (error) {
      console.error("Profile update failed:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.message,
      });
    }
  };

  return (
    <div className="md:max-w-7xl px-4 md:px-20 mx-auto text py-5 font-[inter-font]">
      <div className="text-4xl my-4 text-center">
        <h2>Update Profile</h2>
      </div>
      <form
        className="border-1 border-green-600 p-6 rounded-xl"
        onSubmit={handleUpdateProfile}
      >
        <fieldset className="fieldset p-2">
          <label className="label text-xl">Name</label>
          <input
            type="text"
            className="input w-full border"
            name="name"
            placeholder="Enter your name"
            defaultValue={user?.displayName}
          />
        </fieldset>
        <fieldset className="fieldset p-2">
          <label className="label text-xl">Photo</label>
          <input
            type="text"
            className="input w-full border"
            placeholder="Enter photo URL"
            defaultValue={user?.photoURL}
            name="photo"
          />
        </fieldset>

        <input
          className="btn w-full bg-green-600 text-white border mt-4"
          type="submit"
          value="Update Profile"
        />
      </form>
    </div>
  );
}

export default UpdateProfile;
