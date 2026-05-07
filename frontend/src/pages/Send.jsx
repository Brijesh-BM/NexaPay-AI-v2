export default function Send() {

  return (

    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold">
        Send Money
      </h1>

      <input
        placeholder="Enter UPI ID"
        className="w-full mt-10 p-4 rounded-2xl bg-[#0f172a]"
      />

      <input
        placeholder="Enter Amount"
        className="w-full mt-5 p-4 rounded-2xl bg-[#0f172a]"
      />

      <button className="w-full mt-6 bg-blue-600 p-4 rounded-2xl">
        Send
      </button>

    </div>
  );
}