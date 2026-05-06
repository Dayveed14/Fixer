import "./About.css";

const FEATURES = [
  {
    title: "Step-by-Step DIY Guides",
    desc: "We break complex repairs into simple, jargon-free steps tailored to your specific gadget model."
  },
  {
    title: "Real time support",
    desc: "Connect with experienced technicians through video or audio calls whenever you need help, so you can get clear, real-time guidance and confidently fix your device step by step."
  },
  {
    title: "Transparent Repair Tracking",
    desc: "Stay updated at every stage—from device received, to diagnosis, repair, and final delivery—so you always know what's happening."
  },
  {
    title: "Active Community Support",
    desc: "Join thousands of users sharing fixes, tips, and device knowledge. Crowdsourced solutions that actually work."
  },
  {
    title: "Expert-Verified Repairs",
    desc: "Every guide and recommendation is reviewed by certified technicians with years of hands-on experience."
  },
  {
    title: "Device Health Reports",
    desc: "Get a detailed breakdown of your device's condition with recommendations on what to fix now versus later."
  },
];

export default function About() {
  return (
    <section className="about">
      <div className="about__left">
        <h2 className="about__title">What Sets Us Apart</h2>
        <p className="about__lead">
          We combine professional-grade repair expertise with an open DIY community —
          no one else does this.
        </p>
        <p className="about__body">
          <strong>We are an agency that understands and prioritizes your devices, ensuring they
          perform at their best through reliable, professional repairs that restore them to
          optimal condition.</strong> Our mission is to empower users with clear, step-by-step
          guidance to repair their gadgets, learn more about how their devices work, and
          easily ship them for professional repair when needed.
        </p>
      </div>

      <div className="about__right">
        <div className="about__scroll-pane">
          {FEATURES.map((f, i) => (
            <div className="about__card" key={i}>
              <h4 className="about__card-title">{f.title}</h4>
              <p className="about__card-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
