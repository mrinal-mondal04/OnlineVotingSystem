import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminElection = () => {
  const navigate = useNavigate();
  const [elections, setElections] = useState([]);

  // ✅ Fetch elections from backend
  const fetchElections = async () => {
    try {
      const res = await axios.get("https://onlinevotingsystem-bfbf.onrender.com/api/elections");
      setElections(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);

  // ✅ Stop election (backend)
  const stopElection = async (id) => {
    try {
      await axios.put(`https://onlinevotingsystem-bfbf.onrender.com/api/elections/stop/${id}`);
      fetchElections(); // refresh UI
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>Admin Panel</h2>
        </div>
      </nav>

      <div className="dashboard-container">

        {/* Create Card */}
        <div
          className="dashboard-card create-card"
          onClick={() => navigate("/admin/election/create")}
        >
          <h3>➕ Create Election</h3>
          <button>Create</button>
        </div>

        {/* Elections from DB */}
        {elections.map((el) => (
          <div
            key={el._id}
            className={`dashboard-card election-card ${el.status}`}
          >
            <h3>{el.name}</h3>
            <p>Status: {el.status}</p>

            <button
              className="stop-btn"
              onClick={() => stopElection(el._id)}
              disabled={el.status === "inactive"}
            >
              Stop
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdminElection;