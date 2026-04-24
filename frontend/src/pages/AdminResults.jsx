import { useEffect, useState } from "react";
import axios from "axios";

const AdminResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await axios.get("https://onlinevotingsystem-bfbf.onrender.com/api/admin/results");
      console.log("API DATA:", res.data);
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();
}, []);

  return (
    <div className="results-container">
      <h1 className="center">Election Results</h1>

      {results.length === 0 ? (
        <p className="center">No results found</p>
      ) : (
        <div className="results-grid">
          {results.map((election) => {
            // find highest vote (winner)
            const maxVotes = Math.max(
              ...(election.candidates?.map((c) => c.votes || 0) || [0])
            );

            return (
              <div key={election._id} className="result-card">
                <h3>{election.name}</h3>

                {election.candidates?.map((candidate, index) => (
                  <div
                    key={candidate._id || index}
                    className={`result-row ${
                      candidate.votes === maxVotes ? "winner" : ""
                    }`}
                  >
                    <span>{candidate.name || candidate}</span>
                    <span>{candidate.votes ?? 0}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminResults;