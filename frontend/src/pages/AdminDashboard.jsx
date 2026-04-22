import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Map each card to its route
  const cards = [
    {
      title: "Create/Manage Election",
      path: "/admin/elections",
    },
    {
      title: "Monitor Voting",
      path: "/adminmonitor",
    },
    {
      title: "Result Generation",
      path: "/adminresults",
    },
    {
      title: "Audit Logs",
      path: "/admin/logs",
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h1>Admin Dashboard</h1>
        </div>

        <div className="navbar-links" onClick={() => navigate("/")}>
          <button className="navbar-btn">Logout</button>
        </div>
      </nav>

      {/* DASHBOARD */}
      <div className="dashboard-container">
        {cards.map((card, index) => (
          <div
            className="dashboard-card"
            key={index}
            onClick={() => navigate(card.path)}
            style={{ cursor: "pointer" }}
          >
            <h3>{card.title}</h3>
            <button onClick={(e) => {
              e.stopPropagation(); // prevent double trigger
              navigate(card.path);
            }}>
              Open
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdminDashboard;