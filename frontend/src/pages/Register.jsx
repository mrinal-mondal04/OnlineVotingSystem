import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    uniqueId: "",
    password: "",
    confirmPassword: "",
  });

  const [captchaValue, setCaptchaValue] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCaptcha = (value) => {
    setCaptchaValue(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // CAPTCHA check
    if (!captchaValue) {
      alert("Please verify captcha");
      return;
    }

    // Password match check
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      // ✅ Map frontend data → backend expected format
      const sendData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.mobile,
        uniqueId: formData.uniqueId,
        password: formData.password,
      };

      const res = await axios.post(
        "https://onlinevotingsystem-bfbf.onrender.com/api/auth/register",
        sendData
      );

      alert(res.data.message || "Registration Successful ✅");

      // ✅ Clear form (UX improvement)
      setFormData({
        firstName: "",
        lastName: "",
        mobile: "",
        email: "",
        uniqueId: "",
        password: "",
        confirmPassword: "",
      });

      setCaptchaValue(null);

      // ✅ Redirect to login
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h3>Share Holders Voting Portal</h3>
        </div>
      </nav>

      <div className="register-container">
        <div className="register-card">
          <h3>Enter details to Register</h3>

          <form onSubmit={handleSubmit}>
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              placeholder="First Name"
              onChange={handleChange}
              required
            />

            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              placeholder="Last Name"
              onChange={handleChange}
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              placeholder="Mobile Number"
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <label>Unique ID</label>
            <input
              type="text"
              name="uniqueId"
              value={formData.uniqueId}
              placeholder="Unique ID"
              onChange={handleChange}
              required
            />

            <label>Create Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Create Password"
              onChange={handleChange}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />

            <div className="captcha">
              <ReCAPTCHA
                sitekey="6LcO1rEsAAAAABR5M2IiBoBOhnKJzYabQ3bmTAS5"
                onChange={handleCaptcha}
              />
            </div>

            <button type="submit">Create Account</button>
          </form>

          <p>
            Already have an account?{" "}
            <button onClick={() => navigate("/login")}>Login</button>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;