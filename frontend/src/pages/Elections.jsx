import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Elections = () => {
  const navigate = useNavigate();

  const [elections, setElections] = useState([]);
  const [votedMap, setVotedMap] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));
  const voterId = user?._id;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ❗ If user not found
        if (!voterId) return;

        // ✅ fetch elections
        const res = await axios.get("https://onlinevotingsystem-bfbf.onrender.com/api/elections");
        setElections(res.data);

        // ✅ check voted status
        const map = {};

        for (let el of res.data) {
          const voteRes = await axios.get(
            `https://onlinevotingsystem-bfbf.onrender.com/api/votes/check?electionId=${el._id}&voterId=${voterId}`
          );

          map[el._id] = voteRes.data.voted;
        }

        setVotedMap(map);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [voterId]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>Share Holders Voting Portal</h2>
        </div>

        <div className="navbar-links">
          <Link to="/">
            <button className="navbar-btn">Logout</button>
          </Link>
        </div>
      </nav>

      {/* ELECTION LIST */}
      <div className="election-container">
        <h1>Available Elections</h1>

        {elections.map((el) => (
          <div key={el._id} className={`election-card ${el.status}`}>
            <h3>{el.name}</h3>

            {/* ACTIVE + NOT VOTED */}
            {el.status === "active" && !votedMap[el._id] && (
              <button
                onClick={() =>
                  navigate("/vote", { state: { election: el } })
                }
              >
                Vote Now
              </button>
            )}

            {/* ALREADY VOTED */}
            {votedMap[el._id] && (
              <p>✔ Successfully Voted</p>
            )}

            {/* INACTIVE */}
            {el.status === "inactive" && !votedMap[el._id] && (
              <p>Closed</p>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Elections;