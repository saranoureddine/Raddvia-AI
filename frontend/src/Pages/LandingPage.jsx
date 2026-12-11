import Navbar from "../components/Navbar";
import Features from "./Features";
import dashboard from "../assets/Dashboard.png";
import "./LandingPage.css";

function LandingPage() {
  return (
    <>
      <Navbar />

      <main className="landing">
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div>
              <span className="badge">✦ AI Email Assistant</span>
              <h1>
                Welcome to <span>Raddvia AI</span>
              </h1>
              <p className="subtitle">
                Your intelligent email assistant for smarter, faster communication.
              </p>

              <ul className="checks">
                <li><b>Smart email management</b> to keep your inbox organized</li>
                <li><b>AI-powered replies</b> to write professional, context-aware responses</li>
                <li>Manage <b>Gmail and Outlook</b> accounts in one place</li>
              </ul>

              <div className="actions">
               <a href="/signup" className="btn btn-primary"> Get Started →</a>
                <a href="#demo" className="btn btn-outline"><span className="play-icon" aria-hidden="true" />See Demo</a>
              </div>

              <div className="works-with">
                <span>Works with</span>
                <span className="provider"><span className="gmail-icon" aria-hidden="true">M</span>Gmail</span>
                <i aria-hidden="true" />
                <span className="provider"><span className="outlook-icon" aria-hidden="true">O</span>Outlook</span>
              </div>
            </div>

            <img
              id="demo"
              className="dashboard"
              src={dashboard}
              alt="Raddvia AI inbox with an AI reply suggestion and email insights"
            />
          </div>
        </section>

        <Features />
      </main>
    </>
  );
}

export default LandingPage;
