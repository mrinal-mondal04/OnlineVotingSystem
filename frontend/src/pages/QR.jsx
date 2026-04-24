import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const QR = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // QR + token coming from OTP page
  const qr = location.state?.qr;
  const token = location.state?.token;

  const [loading, setLoading] = useState(false);

  const verifyQR = async () => {
    try {
      if (!token) {
        return (
    <div>
      <h2>Invalid session. Please login again.</h2>
      <button onClick={() => navigate("/login")}>
        Go to Login
      </button>
    </div>
  );
      }

      setLoading(true);

      const res = await axios.post(
        "https://onlinevotingsystem-bfbf.onrender.com/api/auth/verify-qr",
        {
          token: token,
        }
      );

      alert(res.data.message);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      // FINAL LOGIN SUCCESS
      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "QR verification failed");
    } finally {
      setLoading(false);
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
          <h2>QR Verification</h2>

          {/* SHOW QR IMAGE */}
          {qr ? (
            <img
              src={qr}
              alt="QR Code"
              style={{
                width: "200px",
                margin: "20px 0",
                border: "1px solid #ccc",
                padding: "10px",
              }}
            />
          ) : (
            <p>No QR found. Please login again.</p>
          )}

          {/* VERIFY BUTTON */}
          <button
            onClick={verifyQR}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify & Login"}
          </button>
        </div>
      </div>
    </>
  );
};

export default QR;