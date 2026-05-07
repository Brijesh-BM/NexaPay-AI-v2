export default function Balance() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  return (

    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold">
        Account Balance
      </h1>

      <div className="mt-10 bg-[#0f172a] p-6 rounded-3xl">

        <h2 className="text-5xl font-bold text-green-400">
          ₹ {user?.balance}
        </h2>

      </div>

    </div>
  );
}