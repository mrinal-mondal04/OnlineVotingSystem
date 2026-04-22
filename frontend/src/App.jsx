import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Dashboard from "./pages/Dashboard";
import Elections from "./pages/Elections";
import Voting from "./pages/Voting";
import Success from "./pages/Success";
import QR from "./pages/QR";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminElectionCreate from "./pages/AdminElectionCreate";
import AdminElection from "./pages/AdminElection";
import AdminResults from "./pages/AdminResults";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/elections" element={<Elections />} />
      <Route path="/vote" element={<Voting />} />
      <Route path="/success" element={<Success />} />
      <Route path="/qr" element={<QR />} />
      <Route path="/admin" element={<AdminLogin />} />
    <Route path="/admindashboard" element={<AdminDashboard />} />
    <Route path="/admin/elections" element={<AdminElection />} />
    <Route path="/admin/election/create" element={<AdminElectionCreate />} />
    <Route path="/adminresults" element={<AdminResults/>}/>
    </Routes>
  );
}

export default App;