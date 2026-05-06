import { useState } from "react";
import "./Testimonials.css";

const TESTIMONIALS = [
  {
    name: "Dame Patience Johnathan",
    avatar: "https://i.pravatar.cc/60?img=47",
    text: "The DIY video tutorials are incredibly detailed! I fixed my laptop screen myself following their step-by-step guide. Saved me money and learned something new.",
  },
  {
    name: "Olaniyi Adeb",
    avatar: "https://i.pravatar.cc/60?img=15",
    text: "My PS5 controller drift issue got resolved in 20 minutes. Found the fix right here, all the tools listed. Followed the guide and it saved my setup completely.",
  },
  {
    name: "Silas F.",
    avatar: "https://i.pravatar.cc/60?img=8",
    text: "My tablet had a cracked screen and I was ready to try anything. Found the guide, watched the video and it came out perfect. These people know what they're doing.",
  },
  {
    name: "Aisha Musa",
    avatar: "https://i.pravatar.cc/60?img=49",
    text: "I shipped my MacBook for repair and had it back in 3 days, good as new. The tracking updates were reassuring throughout the whole process.",
  },
  {
    name: "Kevin Osei",
    avatar: "https://i.pravatar.cc/60?img=13",
    text: "Got on a video call with a tech and they walked me through fixing my phone's charging port. Absolute lifesaver. Didn't have to spend a dime at a shop.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(2);

  return (
    <section className="testimonials">
      <div className="testimonials__header">
        <span className="testimonials__quote-mark">"</span>
        <div>
          <h2 className="testimonials__title">What Our Users Say</h2>
          <p className="testimonials__sub">
            Hear from people who've successfully repaired their devices using our platform.
            From quick DIY fixes to guided support and seamless shipments, our users share
            real experiences you can trust.
          </p>
        </div>
        <span className="testimonials__quote-mark testimonials__quote-mark--right">"</span>
      </div>

      <div className="testimonials__carousel">
        {TESTIMONIALS.map((t, i) => {
          const dist = i - active;
          const isCenter = dist === 0;
          const isAdj = Math.abs(dist) === 1;
          const isFar = Math.abs(dist) === 2;

          return (
            <div
              className={`testimonials__card ${isCenter ? "center" : ""} ${isAdj ? "adjacent" : ""} ${isFar ? "far" : ""}`}
              key={i}
              style={{ "--offset": dist }}
              onClick={() => setActive(i)}
            >
              <img src={t.avatar} alt={t.name} className="testimonials__card-avatar" />
              <p className="testimonials__card-name">{t.name}</p>
              {isCenter && <p className="testimonials__card-text">{t.text}</p>}
            </div>
          );
        })}
      </div>

      <div className="testimonials__dots">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            className={`testimonials__dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
