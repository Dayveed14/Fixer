import "./Hero.css";
import { useNavigate } from "react-router-dom";
export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__headline">
          <div className="hero__line">Get Real-time aid in</div>
          <div className="hero__line">diagnosing &amp; fixing your</div>
          <div className="hero__line">gadgets with fixer</div>
        </div>

        <p className="hero__sub">
          Access premium repair services, expert guidance and flexible solutions
          with fixer — <strong>your trusted partner in tech maintenance</strong>
        </p>

        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={() => scrollTo("#resources")}>
            Browse DIY Guides
          </button>
          <button
            className="hero__btn hero__btn--secondary"
            onClick={() => navigate("/diagnosis")}
          >
            Run a diagnostic
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
