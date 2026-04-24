import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // receive uniqueId from Login page
  const uniqueId = location.state?.uniqueId;

  const [otp, setOtp] = useState("");

  const verifyOTP = async (e) => {
    e.preventDefault(); // IMPORTANT

    try {
      const res = await axios.post(
        "https://onlinevotingsystem-bfbf.onrender.com/api/auth/verify-otp",
        {
          uniqueId,
          otp,
        }
      );

      alert(res.data.message);

      // send QR to next page
      navigate("/qr", { state: { qr: res.data.qr,
    token: res.data.token } });

    } catch (err) {
      alert(err.response?.data?.message || "OTP failed");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>TrustVote</h2>
        </div>
      </nav>

      <div className="register-container">
        <div className="register-card">
          <h2>Enter OTP</h2>

          <form onSubmit={verifyOTP}>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <br /><br />

            <button type="submit">Verify</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default OTP;