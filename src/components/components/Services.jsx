import "./Services.css";
import { useNavigate } from "react-router-dom";
  
const SERVICES = [
  {
    title: "Voice & Video Call Assistance",
    desc: "Get instant help from a repair expert via voice or video call. They guide you step-by-step, answer your questions in real time, and help you fix your device correctly as you go.",
  },
  {
    title: "Shipment for Repair",
    desc: "Prefer a hands-off approach? Send your device to us and let our experts handle the repair—from pickup to safe return, hassle-free.",
  },
];

function DiagnosticBtn() {
  const navigate = useNavigate();
  return (
    <button className="services__diag-btn"  onClick={() => navigate("/diagnosis")}>
      Run a diagnostic
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

export default function Services() {
  const navigate = useNavigate();
  return (
    <section className="services">
      <div className="services__header">
        <div className="services__header-left">
          <h2 className="services__eyebrow">
            <span className="services__eyebrow-blue">fixer's</span>
            <span className="services__eyebrow-sep" />
            Services
          </h2>
          <p className="services__lead">
            Whether you're a hands-on fixer or prefer to let the pros handle it, we've got you covered
          </p>
          <p className="services__body">
            Start by identifying your device issue using simple guided checks and helpful articles,
            then get real-time support through voice or video call assistance for step-by-step
            guidance. If you prefer, you can carry out the repair yourself with expert help or choose
            our secure shipment service and let professionals handle it from start to finish.
          </p>
        </div>
        <div className="services__header-right">
          <DiagnosticBtn />
        </div>
      </div>

      <div className="services__cards">
        {SERVICES.map((s, i) => (
          <div className="services__card" key={i}>
            <div className="services__card-content">
              <h3 className="services__card-title">{s.title}</h3>
              <p className="services__card-desc">{s.desc}</p>
            </div>
            <button className="services__card-arrow" aria-label="Learn more">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3.75 14.25L14.25 3.75M14.25 3.75H6.75M14.25 3.75V11.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
