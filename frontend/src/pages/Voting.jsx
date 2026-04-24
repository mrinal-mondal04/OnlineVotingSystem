import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Voting = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const election = location.state?.election;

  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Get user
  const user = JSON.parse(localStorage.getItem("user"));
  const voterId = user?._id;

  // ❗ Safety checks
  if (!user) {
    return <h2 className="center">Please login first</h2>;
  }

  if (!election) {
    return <h2 className="center">No election data found</h2>;
  }

  const vote = async () => {
    if (!selected) return alert("Select a candidate");

    try {
      setLoading(true);

      const res = await axios.post(
        "https://onlinevotingsystem-bfbf.onrender.com/api/votes/vote",
        {
          electionId: election._id,
          candidateId: selected,
          voterId: voterId,
        }
      );

      navigate("/success", {
        state: {
          electionName: election.name,
          receiptId: res.data.receiptId,
          timestamp: res.data.timestamp,
        },
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error voting");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vote-container">
      <div className="vote-card">
        <h1 className="vote-title">{election.name}</h1>
        <h3 className="vote-subtitle">Select Candidate</h3>

        <div className="candidate-list">
          {election.candidates.map((c, index) => {
            const id = c._id || index;

            return (
              <div
                key={id}
                className={`candidate-card ${
                  selected === id ? "selected" : ""
                }`}
                onClick={() => setSelected(id)}
              >
                {c.name}
              </div>
            );
          })}
        </div>

        <button className="submit-btn" onClick={vote} disabled={loading}>
          {loading ? "Submitting..." : "Submit Vote"}
        </button>
      </div>
    </div>
  );
};

export default Voting;