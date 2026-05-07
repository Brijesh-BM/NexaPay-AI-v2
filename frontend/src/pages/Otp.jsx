import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Otp() {

  const navigate = useNavigate();

  const [mobile, setMobile] =
    useState(localStorage.getItem("mobile") || "");

  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          mobile,
          otp,
        }
      );

      alert("OTP Verified");

      navigate("/");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "OTP Verification Failed"
      );

    }
  };

  return (

    <div className="min-h-screen bg-black flex justify-center items-center text-white">

      <div className="w-[390px] bg-[#071120] p-8 rounded-[35px] border border-blue-900">

        <h1 className="text-4xl font-bold text-center text-blue-500">
          OTP Verification
        </h1>

        <p className="text-center text-gray-400 mt-3">
          Enter the OTP sent to your mobile
        </p>

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full mt-8 p-4 rounded-2xl bg-[#0f172a]"
        />

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full mt-5 p-4 rounded-2xl bg-[#0f172a]"
        />

        <button
          onClick={verifyOtp}
          className="w-full mt-6 bg-blue-600 p-4 rounded-2xl"
        >
          Verify OTP
        </button>

      </div>

    </div>
  );
}