import { useState } from "react";

export default function Wallet() {

  const [banks, setBanks] = useState([]);

  const [bankName, setBankName] =
    useState("");

  const addBank = () => {

    if (!bankName) return;

    setBanks([
      ...banks,
      bankName,
    ]);

    setBankName("");
  };

  return (

    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-4xl font-bold">
        Bank Wallet
      </h1>

      <div className="mt-8 bg-[#0f172a] p-6 rounded-3xl">

        <input
          type="text"
          placeholder="Enter Bank Name"
          value={bankName}
          onChange={(e) =>
            setBankName(e.target.value)
          }
          className="w-full p-4 rounded-2xl bg-black"
        />

        <button
          onClick={addBank}
          className="w-full mt-5 bg-blue-600 p-4 rounded-2xl"
        >
          Link Bank Account
        </button>

        <div className="mt-8 space-y-4">

          {banks.map((bank, index) => (

            <div
              key={index}
              className="p-5 bg-blue-600 rounded-2xl"
            >
              {bank}
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}