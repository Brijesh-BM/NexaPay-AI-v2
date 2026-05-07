import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {

  const navigate = useNavigate();

  const [loginType, setLoginType] =
    useState("email");

  const [email, setEmail] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [password, setPassword] =
    useState("");

  const login = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email:
            loginType === "email"
              ? email
              : "",

          mobile:
            loginType === "mobile"
              ? mobile
              : "",

          password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/home");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Login Failed"
      );

      console.log(err);

    }
  };

  return (

    <div className="min-h-screen bg-black flex justify-center items-center text-white">

      <div className="w-[390px] bg-[#071120] p-8 rounded-[35px] border border-blue-900 shadow-2xl">

        {/* LOGO */}

        <h1 className="text-5xl text-blue-500 font-bold text-center">
          NexaPay
        </h1>

        <p className="text-center text-gray-400 mt-3">
          Smart Fintech Payments
        </p>

        {/* LOGIN TYPE */}

        <div className="flex gap-3 mt-8">

          <button
            onClick={() => setLoginType("email")}
            className={`flex-1 p-3 rounded-xl ${
              loginType === "email"
                ? "bg-blue-600"
                : "bg-[#0f172a]"
            }`}
          >
            Email
          </button>

          <button
            onClick={() => setLoginType("mobile")}
            className={`flex-1 p-3 rounded-xl ${
              loginType === "mobile"
                ? "bg-blue-600"
                : "bg-[#0f172a]"
            }`}
          >
            Mobile
          </button>

        </div>

        {/* EMAIL LOGIN */}

        {loginType === "email" ? (

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full mt-6 p-4 rounded-2xl bg-[#0f172a] border border-blue-900"
          />

        ) : (

          <input
            type="text"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) =>
              setMobile(e.target.value)
            }
            className="w-full mt-6 p-4 rounded-2xl bg-[#0f172a] border border-blue-900"
          />

        )}

        {/* PASSWORD */}

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full mt-4 p-4 rounded-2xl bg-[#0f172a] border border-blue-900"
        />

        {/* LOGIN BUTTON */}

        <button
          onClick={login}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 p-4 rounded-2xl text-lg font-bold"
        >
          Login
        </button>

        {/* SIGNUP BUTTON */}

        <button
          onClick={() => navigate("/signup")}
          className="w-full mt-4 border border-blue-700 p-4 rounded-2xl"
        >
          Create New Account
        </button>

      </div>

    </div>
  );
}