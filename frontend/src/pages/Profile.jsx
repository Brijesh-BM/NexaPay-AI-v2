import { useState } from "react";

export default function Profile() {

  const storedUser =
    JSON.parse(localStorage.getItem("user")) || {};

  const [name, setName] =
    useState(storedUser.name || "");

  const [bio, setBio] =
    useState(storedUser.bio || "");

  const [address, setAddress] =
    useState(storedUser.address || "");

  const [dob, setDob] =
    useState(storedUser.dob || "");

  const [image, setImage] =
    useState(storedUser.image || "");

  const saveProfile = () => {

    const updatedUser = {

      ...storedUser,

      name,
      bio,
      address,
      dob,
      image,

    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    alert("Profile Saved Successfully");

  };

  return (

    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-4xl font-bold">
        Profile
      </h1>

      <div className="mt-8 bg-[#0f172a] p-6 rounded-3xl">

        {/* PROFILE IMAGE */}

        <div className="flex justify-center">

          <img
            src={
              image ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt=""
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
          />

        </div>

        {/* IMAGE URL */}

        <input
          type="text"
          placeholder="Profile Image URL"
          value={image}
          onChange={(e) =>
            setImage(e.target.value)
          }
          className="w-full mt-5 p-4 rounded-2xl bg-black border border-blue-900"
        />

        {/* NAME */}

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full mt-5 p-4 rounded-2xl bg-black border border-blue-900"
        />

        {/* BIO */}

        <textarea
          placeholder="Bio"
          value={bio}
          onChange={(e) =>
            setBio(e.target.value)
          }
          className="w-full mt-5 p-4 rounded-2xl bg-black border border-blue-900"
        />

        {/* ADDRESS */}

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
          className="w-full mt-5 p-4 rounded-2xl bg-black border border-blue-900"
        />

        {/* DOB */}

        <input
          type="date"
          value={dob}
          onChange={(e) =>
            setDob(e.target.value)
          }
          className="w-full mt-5 p-4 rounded-2xl bg-black border border-blue-900"
        />

        {/* SAVE BUTTON */}

        <button
          onClick={saveProfile}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 p-4 rounded-2xl"
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}