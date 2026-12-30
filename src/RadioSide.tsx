import { useState } from "react";

const stations = [
  { freq: "91.1", preset: "LifeGuard", title: "LifeGuard AI", text: "First-aid guidance with the Gemini API." },
  { freq: "98.3", preset: "Localbiz", title: "Localbiz Hub", text: "Helping local vendors get discovered." },
  { freq: "104.8", preset: "Copilot", title: "IT Support Copilot", text: "Agentic RAG, from notebook to product." },
];

const css = `
.radio { max-width: 340px; margin: 0 auto; padding: 18px; border-radius: 24px; background: #e8603c; color: #1c1a17; border: 3px solid #1c1a17; }
.radio-screen { background: #f6efdc; border-radius: 12px; padding: 14px; min-height: 108px; }
.radio-screen strong { display: block; font-size: 30px; }
.radio-screen b { display: block; }
.radio-screen p { margin: 2px 0 0; font-size: 13px; }
.radio-dial { position: relative; height: 26px; margin: 14px 0; border-bottom: 2px solid #1c1a17;
  background: repeating-linear-gradient(90deg, #1c1a17 0 2px, transparent 2px 16px) bottom / 100% 10px no-repeat; }
.radio-needle { position: absolute; top: 0; width: 4px; height: 26px; background: #f6efdc; transition: left .4s; }
.radio-lower { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.radio-speaker { flex: 1; height: 84px; background: radial-gradient(#1c1a17 3px, transparent 4px) 0 0 / 14px 14px; }
.radio-knob { width: 72px; height: 72px; border-radius: 50%; border: 0; background: #1c1a17; cursor: pointer; position: relative; transition: transform .4s; }
.radio-knob::after { content: ""; position: absolute; top: 8px; left: 33px; width: 6px; height: 20px; border-radius: 3px; background: #f6efdc; }
.radio-presets { display: flex; gap: 8px; margin: 14px 0 0; padding: 0; border: 0; }
.radio-presets label { flex: 1; position: relative; cursor: pointer; text-align: center; }
.radio-presets input { position: absolute; opacity: 0; }
.radio-presets span { display: block; padding: 8px 4px; border: 2px solid #1c1a17; border-radius: 8px; font-size: 12px; }
.radio-presets input:checked + span { background: #1c1a17; color: #f6efdc; }
.radio-presets input:focus-visible + span, .radio-knob:focus-visible { outline: 3px solid #f6efdc; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .radio-needle, .radio-knob { transition: none; } }
`;

export default function RadioSide() {
  const [active, setActive] = useState(0);
  const station = stations[active];

  return (
    <aside className="hero-side">
      <style>{css}</style>
      <div className="radio">
        <div className="radio-screen" aria-live="polite">
          <strong>{station.freq} FM</strong>
          <b>{station.title}</b>
          <p>{station.text}</p>
        </div>
        <div className="radio-dial" aria-hidden="true">
          <i className="radio-needle" style={{ left: `${15 + active * 35}%` }} />
        </div>
        <div className="radio-lower">
          <div className="radio-speaker" aria-hidden="true" />
          <button type="button" className="radio-knob" aria-label="Next station"
            style={{ transform: `rotate(${(active - 1) * 70}deg)` }}
            onClick={() => setActive((active + 1) % stations.length)} />
        </div>
        <fieldset className="radio-presets" aria-label="Choose a station">
          {stations.map((s, i) => (
            <label key={s.freq}>
              <input type="radio" name="station" checked={i === active} onChange={() => setActive(i)} />
              <span>{s.preset}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </aside>
  );
}
