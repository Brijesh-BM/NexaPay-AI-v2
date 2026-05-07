import { useNavigate } from "react-router-dom";

export default function Home() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user"));

  return (

    <div className="min-h-screen bg-black text-white flex justify-center">

      <div className="w-[390px] min-h-screen bg-[#050b18]">

        {/* HEADER */}

        <div className="p-5">

          <p className="text-gray-400">
            Welcome Back 👋
          </p>

          <h1 className="text-3xl font-bold mt-2">
            {user?.name || "User"}
          </h1>

        </div>

        {/* BALANCE */}

        <div className="mx-4 bg-gradient-to-r from-blue-700 to-cyan-500 rounded-3xl p-6">

          <p className="text-blue-100">
            Available Balance
          </p>

          <h2 className="text-4xl font-bold mt-3">
            ₹ {user?.balance || 0}
          </h2>

          <div className="flex gap-3 mt-6">

            <button
              onClick={() => navigate("/wallet")}
              className="flex-1 bg-black/20 p-3 rounded-2xl"
            >
              Wallet
            </button>

            <button
              onClick={() => navigate("/send")}
              className="flex-1 bg-black/20 p-3 rounded-2xl"
            >
              Send
            </button>

          </div>

        </div>

        {/* QUICK ACTIONS */}

        <div className="px-4 mt-8">

          <h2 className="text-2xl font-bold">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4 mt-5">

            <button
              onClick={() => navigate("/scan")}
              className="bg-[#0f172a] p-5 rounded-2xl"
            >
              📷 Scan & Pay
            </button>

            <button
              onClick={() => navigate("/balance")}
              className="bg-[#0f172a] p-5 rounded-2xl"
            >
              💳 Check Balance
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="bg-[#0f172a] p-5 rounded-2xl"
            >
              👤 Profile
            </button>

            <button
              onClick={() => navigate("/wallet")}
              className="bg-[#0f172a] p-5 rounded-2xl"
            >
              🏦 Bank Wallet
            </button>

          </div>

        </div>

        {/* AI INSIGHT */}

        <div className="mx-4 mt-8 bg-[#0f172a] p-5 rounded-3xl border border-blue-900">

          <h2 className="text-xl text-blue-400 font-bold">
            AI Insight ✨
          </h2>

          <p className="text-gray-400 mt-3">
            Your spending reduced by 12% this month.
          </p>

        </div>

      </div>

    </div>
  );
}