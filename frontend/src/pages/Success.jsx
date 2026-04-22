import { Link, useLocation } from "react-router-dom";

const Success = () => {
  const location = useLocation();

  const { electionName, receiptId, timestamp } = location.state || {};

  return (
    <div className="success-container">
      <h1>✅ Vote Successfully Submitted</h1>

      <div className="receipt-card">
        <p><strong>Election:</strong> {electionName}</p>
        <p><strong>Receipt ID:</strong> {receiptId}</p>
        <p><strong>Time:</strong> {new Date(timestamp).toLocaleString()}</p>
        <Link to="/dashboard"><button>Go to Home</button></Link>
      </div>
    </div>
  );
};

export default Success;