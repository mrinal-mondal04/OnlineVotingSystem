import { Link } from "react-router-dom";
const Home = () => {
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
          <Link to="/admin"><button className="navbar-btn">Admin Login</button></Link>
          <Link to="/login"><button className="navbar-btn">Login</button></Link>
          <Link to="/register"><button className="navbar-btn">Register to Vote</button></Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">
          Securing Your Vote, <br /> Defining Our Future
        </h1>

        <Link to="/register"><button className="hero-btn">Register to Vote</button></Link>
        <p className="hero-link">Learn More</p>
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

export default Home;