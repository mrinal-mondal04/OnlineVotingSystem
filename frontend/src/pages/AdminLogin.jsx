import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    admin_id: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://onlinevotingsystem-bfbf.onrender.com/api/admin/login", formData);

      if (res.data.success) {
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admindashboard");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Admin Login</h2>

        <form onSubmit={handleLogin}>
          <label>Admin ID</label>
          <input
            type="text"
            name="admin_id"
            value={formData.admin_id}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;