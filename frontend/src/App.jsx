import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Wallet from "./pages/Wallet";
import Scan from "./pages/Scan";
import Send from "./pages/Send";
import Balance from "./pages/Balance";
import Profile from "./pages/Profile";

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />

        <Route path="/wallet" element={<Wallet />} />

        <Route path="/scan" element={<Scan />} />

        <Route path="/send" element={<Send />} />

        <Route path="/balance" element={<Balance />} />

        <Route path="/profile" element={<Profile />} />

      </Routes>

    </BrowserRouter>

  );
}