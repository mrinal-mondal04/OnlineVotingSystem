import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminElectionCreate = () => {
  const navigate = useNavigate();

  const [electionName, setElectionName] = useState("");
  const [candidateInput, setCandidateInput] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false); // 🔥 new

  const addCandidate = () => {
    if (!candidateInput.trim()) return;

    // ❗ prevent duplicate candidates
    if (candidates.includes(candidateInput.trim())) {
      alert("Candidate already added");
      return;
    }

    setCandidates([...candidates, candidateInput.trim()]);
    setCandidateInput("");
  };

  const launchElection = async () => {
    if (!electionName.trim() || candidates.length === 0) {
      alert("Enter election name and candidates");
      return;
    }

    try {
      setLoading(true); // 🔥 disable button

      await axios.post("https://onlinevotingsystem-bfbf.onrender.com/api/elections/create", {
        name: electionName.trim(),
        candidates: candidates.map((c) => ({ name: c })),
      });

      alert("Election Created Successfully");

      // 🔥 reset state (important UX)
      setElectionName("");
      setCandidates([]);
      setCandidateInput("");

      navigate("/admindashboard");

    } catch (error) {
      console.error(error);
      alert("Error creating election");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>Create Election</h2>
        </div>

        <div className="navbar-links">
          <button
            className="navbar-btn"
            onClick={launchElection}
            disabled={loading}
          >
            {loading ? "Launching..." : "Launch"}
          </button>
        </div>
      </nav>

      <div className="form-container">
        <div className="form-card">
          <h2>New Election</h2>

          <label>Election Name</label>
          <input
            type="text"
            value={electionName}
            onChange={(e) => setElectionName(e.target.value)}
          />

          <label>Candidate Name</label>
          <div className="candidate-input">
            <input
              type="text"
              value={candidateInput}
              onChange={(e) => setCandidateInput(e.target.value)}
            />
            <button onClick={addCandidate}>+</button>
          </div>

          <ul className="candidate-list">
            {candidates.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default AdminElectionCreate;