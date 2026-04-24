import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    uniqueId: "",
    password: "",
  });

  const [captchaValue, setCaptchaValue] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCaptcha = (value) => {
    setCaptchaValue(value);
  };

  const handleLogin = async (e) => {
    e.preventDefault(); // ✅ important

    if (!captchaValue) {
      alert("Please verify captcha");
      return;
    }

    try {
      const res = await axios.post(
        "https://onlinevotingsystem-bfbf.onrender.com/api/auth/login",
        {
          uniqueId: formData.uniqueId,
          password: formData.password,
        }
      );
      
      alert(res.data.message);

      // go to OTP page
      navigate("/otp", { state: { uniqueId: formData.uniqueId } });

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>Share Holders Voting Portal</h2>
        </div>
      </nav>

      <div className="register-container">
        <div className="register-card">
          <h2>Login Credentials</h2>

          <form onSubmit={handleLogin}>
            <label>Unique ID</label>
            <input
              type="text"
              name="uniqueId"
              value={formData.uniqueId}
              placeholder="Unique ID"
              onChange={handleChange}
              required
            />

            <br /><br />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <br /><br />

            <div className="captcha">
              <ReCAPTCHA
                sitekey="6LcO1rEsAAAAABR5M2IiBoBOhnKJzYabQ3bmTAS5"
                onChange={handleCaptcha}
              />
            </div>

            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;