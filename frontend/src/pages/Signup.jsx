import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          mobile,
          password,
        }
      );

      localStorage.setItem(
        "mobile",
        mobile
      );

      alert(
        "OTP Sent. Check backend terminal."
      );

      navigate("/otp");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Signup Failed"
      );

    }
  };

  return (

    <div className="min-h-screen bg-black flex justify-center items-center text-white">

      <div className="w-[390px] bg-[#071120] p-8 rounded-[35px] border border-blue-900">

        <h1 className="text-4xl font-bold text-center text-blue-500">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mt-8 p-4 rounded-2xl bg-[#0f172a]"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-4 p-4 rounded-2xl bg-[#0f172a]"
        />

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full mt-4 p-4 rounded-2xl bg-[#0f172a]"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-4 p-4 rounded-2xl bg-[#0f172a]"
        />

        <button
          onClick={signup}
          className="w-full mt-6 bg-blue-600 p-4 rounded-2xl"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}