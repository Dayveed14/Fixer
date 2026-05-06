import { useState } from "react";
import "./css/Diagnosis.css";

const DEVICE_TYPES = [
  "Smartphone",
  "Laptop",
  "Tablet",
  "Desktop PC",
  "Smart Watch",
  "Gaming Console",
  "Printer",
  "Other",
];

const SYMPTOMS = [
  "Make noise",
  "Overheating",
  "Battery drains fast",
  "Burning smell",
  "Touchscreen unresponsive",
  "Lagging",
  "Keyboard not working",
  "Random restart",
  "Won't charge",
];

export default function Diagnosis() {
  const [deviceType, setDeviceType] = useState("");
  const [brand, setBrand] = useState("");
  const [primaryFault, setPrimaryFault] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [description, setDescription] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleSymptom = (s) =>
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const handleRun = () => {
    console.log({ deviceType, brand, primaryFault, selectedSymptoms, description });
    // wire up diagnostic logic here
  };

  return (
    <div className="diag">
      {/* ── LEFT ── */}
      <div className="diag__left">
        <div className="diag__badge">fixer's</div>
        <h1 className="diag__title">Smart Issue Analyzer</h1>
        <p className="diag__body">
          Can't fix it yourself? Send your device in for professional repair.
          Schedule a collection, and we'll handle everything from pickup to
          repair and safe return—keeping you updated every step of the way.
        </p>
      </div>

      {/* ── RIGHT ── */}
      <div className="diag__right">
        <p className="diag__prompt">
          Describe your device and it's symptoms to get a diagnosis
        </p>

        {/* Device type + Brand row */}
        <div className="diag__row">
          <div className="diag__field">
            <label className="diag__label">Device type</label>
            <div className="diag__select-wrap">
              <button
                className="diag__select"
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span className={deviceType ? "diag__select-value" : "diag__select-placeholder"}>
                  {deviceType || "Choose a device"}
                </span>
                <svg
                  className={`diag__chevron ${dropdownOpen ? "open" : ""}`}
                  width="14" height="14" viewBox="0 0 14 14" fill="none"
                >
                  <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {dropdownOpen && (
                <ul className="diag__dropdown">
                  {DEVICE_TYPES.map((d) => (
                    <li
                      key={d}
                      className={`diag__dropdown-item ${deviceType === d ? "selected" : ""}`}
                      onClick={() => { setDeviceType(d); setDropdownOpen(false); }}
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="diag__field">
            <label className="diag__label">Gadget brand/model</label>
            <input
              className="diag__input"
              type="text"
              placeholder="e.g. iPhone 17 pro"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </div>
        </div>

        {/* Primary fault */}
        <div className="diag__field diag__field--full">
          <label className="diag__label">Primary fault</label>
          <input
            className="diag__input"
            type="text"
            placeholder="e.g. Water damage"
            value={primaryFault}
            onChange={(e) => setPrimaryFault(e.target.value)}
          />
        </div>

        {/* Additional symptoms */}
        <div className="diag__field diag__field--full">
          <label className="diag__label">Additional symptoms</label>
          <div className="diag__chips">
            {SYMPTOMS.map((s) => (
              <button
                key={s}
                className={`diag__chip ${selectedSymptoms.includes(s) ? "active" : ""}`}
                onClick={() => toggleSymptom(s)}
                type="button"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Free text description */}
        <div className="diag__field diag__field--full">
          <label className="diag__label">Describe the fault in your own words</label>
          <textarea
            className="diag__textarea"
            placeholder="e.g. My keyboard stopped working after I did a system reboot..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
          />
        </div>

        {/* Action buttons */}
        <div className="diag__actions">
          <button className="diag__btn diag__btn--skip">Skip</button>
          <button className="diag__btn diag__btn--run" onClick={handleRun}>
            Run diagnostic
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M3.75 14.25L14.25 3.75M14.25 3.75H6.75M14.25 3.75V11.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
