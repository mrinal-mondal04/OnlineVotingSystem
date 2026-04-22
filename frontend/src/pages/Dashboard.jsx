import { Link,useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
const handleLogout = () => {
  localStorage.clear(); // remove user/token
  navigate("/", { replace: true }); // prevent going back
};
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="navbar-circle"></div>
          <h2>Share Holders Voting Portal</h2>
        </div>

        <div className="navbar-links">
          <span>Home</span>
          <button className="navbar-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">
          Securing Your Vote, <br /> Defining Our Future
        </h1>

        <Link to="/elections"><button className="hero-btn">View Elections</button></Link>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="features-card">
          <div className="features-icon"></div>
          <h3>Simple Registration</h3>
          <p>Easy and smooth registration process.</p>
        </div>

        <div className="features-card">
          <div className="features-icon"></div>
          <h3>Multi-Factor Security</h3>
          <p>Advanced authentication ensures safety.</p>
        </div>

        <div className="features-card">
          <div className="features-icon"></div>
          <h3>Transparent Results</h3>
          <p>Results are visible and verifiable.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>Home | About | Contact</div>
        <p>© 2026 TrustVote</p>
        <span>← Back</span>
      </footer>
    </>
  );
};

export default Dashboard;