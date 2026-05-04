import { useState, useEffect } from "react";

const BATCHES = [
  { id: "FF-2026-001", brand: "Brand Partner A", status: "Growing", day: 8, totalDays: 14, sheets: 120, temp: 24.3, humidity: 92, co2: 410, substrate: "Hemp hurd + wheat bran", strain: "Ganoderma lucidum GF-7", energy: "100% Wind (RECs verified)", certifications: ["GOTS Pending", "Bluesign"], passport: "QR-FF001-2026", finish: "Natural Tan", thickness: "1.2mm" },
  { id: "FF-2026-002", brand: "Brand Partner B", status: "Finishing", day: 14, totalDays: 14, sheets: 80, temp: 22.1, humidity: 45, co2: 390, substrate: "Corn stover + rice bran", strain: "Ganoderma lucidum GF-7", energy: "100% Solar (RECs verified)", certifications: ["GOTS Certified"], passport: "QR-FF002-2026", finish: "Charcoal", thickness: "1.4mm" },
  { id: "FF-2026-003", brand: "Brand Partner C", status: "Delivered", day: 14, totalDays: 14, sheets: 200, temp: null, humidity: null, co2: null, substrate: "Sawdust + soybean meal", strain: "Pleurotus ostreatus PO-3", energy: "100% Wind (RECs verified)", certifications: ["GOTS Certified", "Bluesign"], passport: "QR-FF003-2026", finish: "Ivory", thickness: "1.0mm" },
];

const MILESTONES = [
  { label: "Substrate Preparation", short: "Prepared", day: 0 },
  { label: "Inoculation", short: "Inoculated", day: 1 },
  { label: "Colonization", short: "Colonizing", day: 3 },
  { label: "Mat Formation", short: "Forming", day: 7 },
  { label: "Harvest", short: "Harvested", day: 12 },
  { label: "Finishing", short: "Finishing", day: 13 },
  { label: "Quality Control", short: "Verified", day: 14 },
];

function LiveIndicator({ size = 6 }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{
        width: size, height: size, borderRadius: "50%", background: "#8BAA7C",
        animation: "livePulse 2s ease-in-out infinite",
        boxShadow: "0 0 8px rgba(139,170,124,0.4)"
      }} />
      <style>{`@keyframes livePulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:.4; transform:scale(0.85); } }`}</style>
    </span>
  );
}

function Icon({ name, size = 16, color = "currentColor" }) {
  const paths = {
    leaf: <path d="M17 8C8 10 5.9 16.09 3.82 21.18L5.21 22L6.6 19.32C8.51 20.45 10.7 21 13 21C17.97 21 22 16.97 22 12V3C20 3 17 5 17 8Z" fill={color}/>,
    shield: <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z" fill={color}/>,
    drop: <path d="M12 2.69L17.66 8.35C18.54 9.22 19.17 10.35 19.43 11.58C20.07 14.55 18.48 17.55 15.72 18.85C13.57 19.87 11.04 19.72 9.02 18.47C7 17.21 5.74 14.98 5.73 12.58C5.73 11.12 6.24 9.72 7.17 8.6L12 2.69Z" fill={color}/>,
    clock: <><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" fill="none"/><path d="M12 7V12L15 15" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/></>,
    globe: <><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" fill="none"/><path d="M3 12H21M12 3C14.5 5.5 15.5 8.5 15.5 12C15.5 15.5 14.5 18.5 12 21C9.5 18.5 8.5 15.5 8.5 12C8.5 8.5 9.5 5.5 12 3Z" stroke={color} strokeWidth="1.5" fill="none"/></>,
    recycle: <path d="M7 7L12 2L17 7M7 17L12 22L17 17M2 12H22" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>,
    doc: <><rect x="5" y="2" width="14" height="20" rx="2" stroke={color} strokeWidth="1.5" fill="none"/><path d="M9 7H15M9 11H15M9 15H12" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    sun: <><circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.5" fill="none"/><path d="M12 2V4M12 20V22M2 12H4M20 12H22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    camera: <><rect x="2" y="6" width="20" height="14" rx="2" stroke={color} strokeWidth="1.5" fill="none"/><circle cx="12" cy="13" r="4" stroke={color} strokeWidth="1.5" fill="none"/><path d="M7 6L8.5 3H15.5L17 6" stroke={color} strokeWidth="1.5" fill="none"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">{paths[name]}</svg>;
}

function SensorReading({ label, value, unit }) {
  return (
    <div style={{ flex: 1, textAlign: "center", padding: "16px 0" }}>
      <div style={{ fontSize: 10, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", marginBottom: 8, fontWeight: 500 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 3 }}>
        <span style={{ fontSize: 28, fontWeight: 300, color: "#2A1F14", fontFamily: "'Cormorant Garamond', 'Garamond', serif", letterSpacing: -1 }}>{value}</span>
        <span style={{ fontSize: 12, color: "#9B8E7E", fontWeight: 400 }}>{unit}</span>
      </div>
    </div>
  );
}

function Timeline({ batch }) {
  const currentIdx = MILESTONES.reduce((acc, m, i) => batch.day >= m.day ? i : acc, 0);
  return (
    <div style={{ position: "relative", padding: "32px 0 16px" }}>
      <div style={{ position: "absolute", top: 44, left: 24, right: 24, height: 1, background: "#E0D5C4" }} />
      <div style={{ position: "absolute", top: 44, left: 24, height: 1, background: "linear-gradient(90deg, #2A1F14, #8B7355)", width: `${(currentIdx / (MILESTONES.length - 1)) * (100 - 8)}%`, transition: "width 0.8s ease" }} />
      <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
        {MILESTONES.map((m, i) => {
          const done = i <= currentIdx;
          const active = i === currentIdx;
          return (
            <div key={m.label} style={{ textAlign: "center", flex: 1 }}>
              <div style={{ width: active ? 18 : 10, height: active ? 18 : 10, borderRadius: "50%", margin: "0 auto", background: done ? "#2A1F14" : "transparent", border: done ? "none" : "1.5px solid #C8BBA8", transition: "all 0.4s ease", boxShadow: active ? "0 0 0 6px rgba(42,31,20,0.08)" : "none" }} />
              <div style={{ fontSize: 9, marginTop: 10, letterSpacing: 1.5, color: active ? "#2A1F14" : done ? "#6B5D4F" : "#B8ADA0", fontWeight: active ? 600 : 400, textTransform: "uppercase" }}>{m.short}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PassportCard({ batch }) {
  return (
    <div style={{ background: "#2A1F14", borderRadius: 2, padding: 32, color: "#F5F0E8", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 8, border: "0.5px solid rgba(200,187,168,0.15)", borderRadius: 1, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 16, right: 16, width: 80, height: 80, border: "0.5px solid rgba(200,187,168,0.08)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", top: -10, right: -10, width: 140, height: 140, border: "0.5px solid rgba(200,187,168,0.04)", borderRadius: "50%" }} />
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 9, letterSpacing: 4, opacity: 0.4, textTransform: "uppercase", fontWeight: 500 }}>Digital Product Passport</div>
        <div style={{ fontSize: 26, marginTop: 12, fontFamily: "'Cormorant Garamond', 'Garamond', serif", fontWeight: 300, letterSpacing: 2 }}>{batch.id}</div>
        <div style={{ width: 40, height: 0.5, background: "rgba(200,187,168,0.3)", margin: "20px 0" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {[["Material Destination", batch.brand], ["Sheet Quantity", `${batch.sheets} panels`], ["Substrate Origin", batch.substrate], ["Mycelium Strain", batch.strain], ["Finish", batch.finish], ["Thickness", batch.thickness], ["Energy Source", batch.energy], ["Passport Reference", batch.passport]].map(([label, value]) => (
            <div key={label}>
              <div style={{ fontSize: 8, letterSpacing: 2.5, opacity: 0.35, textTransform: "uppercase", fontWeight: 500 }}>{label}</div>
              <div style={{ marginTop: 4, fontSize: 13, fontWeight: 300, letterSpacing: 0.3, color: value.includes("Wind") || value.includes("Solar") ? "#A8C5A0" : "#F5F0E8" }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: "0.5px solid rgba(200,187,168,0.12)", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {batch.certifications.map(c => (
            <span key={c} style={{ padding: "5px 14px", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", border: `0.5px solid ${c.includes("Certified") ? "rgba(168,197,160,0.4)" : "rgba(200,187,168,0.2)"}`, color: c.includes("Certified") ? "#A8C5A0" : "rgba(245,240,232,0.6)", fontWeight: 500 }}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FungiFoundryPortal() {
  const [selectedBatch, setSelectedBatch] = useState(0);
  const [tab, setTab] = useState("live");
  const [fadeIn, setFadeIn] = useState(false);
  const batch = BATCHES[selectedBatch];

  useEffect(() => { setFadeIn(true); }, []);

  const switchBatch = (i) => { setFadeIn(false); setTimeout(() => { setSelectedBatch(i); setFadeIn(true); }, 200); };

  return (
    <div style={{ minHeight: "100vh", background: "#FAF7F2", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", color: "#2A1F14", transition: "opacity 0.4s ease", opacity: fadeIn ? 1 : 0 }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* Navigation */}
      <div style={{ padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "0.5px solid #E0D5C4" }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: 6, textTransform: "uppercase", color: "#2A1F14" }}>Fungi Foundry</div>
          <div style={{ fontSize: 9, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", marginTop: 2, fontWeight: 500 }}>Material Transparency Portal</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LiveIndicator size={5} />
          <span style={{ fontSize: 10, letterSpacing: 2, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500 }}>{BATCHES.filter(b => b.status === "Growing").length} Active</span>
        </div>
      </div>

      {/* Batch Selector */}
      <div style={{ padding: "20px 32px", display: "flex", gap: 12 }}>
        {BATCHES.map((b, i) => (
          <button key={b.id} onClick={() => switchBatch(i)} style={{ padding: "14px 20px", border: "0.5px solid", borderColor: i === selectedBatch ? "#2A1F14" : "#D8CFC2", background: i === selectedBatch ? "#2A1F14" : "transparent", color: i === selectedBatch ? "#F5F0E8" : "#6B5D4F", cursor: "pointer", fontFamily: "inherit", borderRadius: 1, transition: "all 0.3s ease", minWidth: 160 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {b.status === "Growing" && <LiveIndicator size={4} />}
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2 }}>{b.id}</span>
            </div>
            <div style={{ fontSize: 9, letterSpacing: 2, marginTop: 6, textTransform: "uppercase", opacity: i === selectedBatch ? 0.6 : 0.5 }}>{b.brand} — {b.status}</div>
          </button>
        ))}
      </div>

      {/* Status Banner */}
      <div style={{ padding: "0 32px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 28px", background: batch.status === "Growing" ? "linear-gradient(135deg, #3A4A2E 0%, #4A5E3A 100%)" : batch.status === "Finishing" ? "linear-gradient(135deg, #4A3A28 0%, #6B5A3E 100%)" : "linear-gradient(135deg, #2A1F14 0%, #3D3028 100%)", color: "#F5F0E8", borderRadius: 2 }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5, textTransform: "uppercase", fontWeight: 500 }}>Batch Status</div>
            <div style={{ fontSize: 22, marginTop: 6, fontFamily: "'Cormorant Garamond', 'Garamond', serif", fontWeight: 300, letterSpacing: 1 }}>
              {batch.status === "Growing" ? "Actively Growing" : batch.status === "Finishing" ? "In Finishing" : "Delivered to Brand Partner"}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 36, fontWeight: 300, fontFamily: "'Cormorant Garamond', 'Garamond', serif", letterSpacing: -1 }}>
              {batch.day}<span style={{ fontSize: 14, opacity: 0.4, marginLeft: 2 }}>/ {batch.totalDays}</span>
            </div>
            <div style={{ fontSize: 9, letterSpacing: 3, opacity: 0.4, textTransform: "uppercase" }}>Days</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "0 32px", display: "flex", gap: 32, borderBottom: "0.5px solid #E0D5C4" }}>
        {[{ key: "live", label: "Growth Livestream" }, { key: "timeline", label: "Production Timeline" }, { key: "passport", label: "Product Passport" }].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{ padding: "14px 0", border: "none", cursor: "pointer", background: "transparent", fontFamily: "inherit", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: tab === t.key ? 600 : 400, color: tab === t.key ? "#2A1F14" : "#9B8E7E", borderBottom: tab === t.key ? "1.5px solid #2A1F14" : "1.5px solid transparent", marginBottom: -0.5, transition: "all 0.3s ease" }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "28px 32px 40px" }}>
        {tab === "live" && (
          <div>
            <div style={{ borderRadius: 2, overflow: "hidden", border: "0.5px solid #E0D5C4", background: "#1C1610", position: "relative", height: 320, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              {batch.status === "Growing" ? (
                <>
                  <div style={{ position: "absolute", top: 16, left: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <LiveIndicator size={5} />
                    <span style={{ color: "#F5F0E8", fontSize: 9, letterSpacing: 3, fontWeight: 500, textTransform: "uppercase" }}>Live</span>
                  </div>
                  <div style={{ position: "absolute", top: 16, right: 20, color: "rgba(245,240,232,0.4)", fontSize: 9, letterSpacing: 2, textTransform: "uppercase" }}>Camera 01 — Growth Chamber</div>
                  <div style={{ position: "relative", width: 80, height: 80, marginBottom: 24 }}>
                    <div style={{ width: 80, height: 80, borderRadius: "50%", border: "0.5px solid rgba(200,187,168,0.2)", animation: "camSpin 8s linear infinite" }} />
                    <div style={{ position: "absolute", inset: 12, borderRadius: "50%", border: "0.5px solid rgba(200,187,168,0.12)", animation: "camSpin 12s linear infinite reverse" }} />
                    <div style={{ position: "absolute", inset: 24, borderRadius: "50%", background: "rgba(139,170,124,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name="camera" size={16} color="rgba(245,240,232,0.5)" />
                    </div>
                  </div>
                  <style>{`@keyframes camSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                  <div style={{ color: "#F5F0E8", fontSize: 13, letterSpacing: 3, fontFamily: "'Cormorant Garamond', 'Garamond', serif", fontWeight: 400, textTransform: "uppercase" }}>Livestream Loading</div>
                  <div style={{ color: "rgba(245,240,232,0.3)", fontSize: 9, letterSpacing: 2, marginTop: 8, textTransform: "uppercase" }}>Connecting to growth chamber — Batch {batch.id}</div>
                  <div style={{ position: "absolute", bottom: 16, left: 20, right: 20, display: "flex", justifyContent: "space-between", color: "rgba(245,240,232,0.3)", fontSize: 9, letterSpacing: 1 }}>
                    <span>Day {batch.day} of {batch.totalDays}</span>
                    <span>{Math.floor(batch.day / batch.totalDays * 100)}% colonization</span>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ position: "relative", width: 60, height: 60, marginBottom: 20 }}>
                    <div style={{ width: 60, height: 60, borderRadius: "50%", border: "0.5px solid rgba(200,187,168,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name="camera" size={18} color="rgba(245,240,232,0.3)" />
                    </div>
                  </div>
                  <div style={{ color: "rgba(245,240,232,0.6)", fontSize: 12, letterSpacing: 3, fontFamily: "'Cormorant Garamond', 'Garamond', serif", textTransform: "uppercase" }}>
                    {batch.status === "Finishing" ? "Timelapse Available" : "Growth Complete"}
                  </div>
                  <div style={{ color: "rgba(245,240,232,0.25)", fontSize: 9, letterSpacing: 2, marginTop: 8, textTransform: "uppercase" }}>
                    {batch.status === "Finishing" ? "14-day growth timelapse recorded" : "Batch delivered — view timelapse in archive"}
                  </div>
                </>
              )}
            </div>

            {batch.temp && (
              <div style={{ display: "flex", marginTop: 20, border: "0.5px solid #E0D5C4", borderRadius: 2, overflow: "hidden" }}>
                <SensorReading label="Temperature" value={batch.temp} unit="°C" />
                <div style={{ width: 0.5, background: "#E0D5C4" }} />
                <SensorReading label="Humidity" value={batch.humidity} unit="%" />
                <div style={{ width: 0.5, background: "#E0D5C4" }} />
                <SensorReading label="CO₂ Level" value={batch.co2} unit="ppm" />
              </div>
            )}

            <div style={{ marginTop: 20, padding: 28, border: "0.5px solid #E0D5C4", borderRadius: 2 }}>
              <div style={{ fontSize: 9, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500, marginBottom: 24 }}>Environmental Impact — This Batch</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {[
                  { icon: "sun", label: "Carbon Emissions", value: "0", unit: "kg CO\u2082", detail: "Produced with 100% certified renewable energy", color: "#6B8F5B" },
                  { icon: "drop", label: "Water Consumed", value: "12", unit: "L / sheet", detail: "Traditional leather requires up to 17,000 litres", color: "#5B7B8F" },
                  { icon: "clock", label: "Growth Duration", value: "14", unit: "days", detail: "Compared to 2+ years for cattle-based leather", color: "#8F7B5B" },
                ].map(m => (
                  <div key={m.label} style={{ textAlign: "center" }}>
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", border: `0.5px solid ${m.color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon name={m.icon} size={16} color={m.color} />
                      </div>
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: 2, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500 }}>{m.label}</div>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4, marginTop: 6 }}>
                      <span style={{ fontSize: 32, fontWeight: 300, color: m.color, fontFamily: "'Cormorant Garamond', 'Garamond', serif", letterSpacing: -1 }}>{m.value}</span>
                      <span style={{ fontSize: 11, color: "#9B8E7E" }}>{m.unit}</span>
                    </div>
                    <div style={{ fontSize: 10, color: "#B8ADA0", marginTop: 6, lineHeight: 1.5 }}>{m.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "timeline" && (
          <div>
            <div style={{ border: "0.5px solid #E0D5C4", borderRadius: 2, padding: "24px 28px" }}>
              <div style={{ fontSize: 9, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500, marginBottom: 8 }}>Production Progress</div>
              <Timeline batch={batch} />
            </div>
            <div style={{ marginTop: 20, border: "0.5px solid #E0D5C4", borderRadius: 2, padding: "24px 28px" }}>
              <div style={{ fontSize: 9, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500, marginBottom: 20 }}>Batch Activity Log</div>
              {[
                { time: "Day 1 — 08:00", event: "Substrate sterilized and inoculated with " + batch.strain },
                { time: "Day 3 — 14:30", event: "First visible mycelium colonization confirmed by lab team" },
                { time: "Day 5 — 09:00", event: "Colonization progressing at expected rate — 35% coverage" },
                { time: "Day 7 — 11:15", event: "Mat formation initiated — humidity adjusted to 95% per protocol" },
                { time: "Day 10 — 16:00", event: "Dense mat structure confirmed — on track for Day 12 harvest" },
                { time: `Day ${batch.day} — Current`, event: batch.status === "Growing" ? `Active growth — ${Math.floor(batch.day / batch.totalDays * 100)}% colonization` : batch.status === "Finishing" ? "Harvest complete — material in finishing process" : "Quality control passed — batch delivered to brand partner" },
              ].map((log, i, arr) => {
                const isCurrent = i === arr.length - 1;
                return (
                  <div key={i} style={{ display: "flex", gap: 20, padding: "14px 0", borderBottom: i < arr.length - 1 ? "0.5px solid #EDE8E0" : "none" }}>
                    <div style={{ width: 120, flexShrink: 0 }}>
                      <div style={{ fontSize: 10, letterSpacing: 1, color: isCurrent ? "#2A1F14" : "#9B8E7E", fontWeight: isCurrent ? 600 : 400 }}>{log.time}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 20, flexShrink: 0 }}>
                      <div style={{ width: isCurrent ? 8 : 5, height: isCurrent ? 8 : 5, borderRadius: "50%", flexShrink: 0, background: isCurrent ? "#6B8F5B" : "#C8BBA8", boxShadow: isCurrent ? "0 0 8px rgba(107,143,91,0.3)" : "none" }} />
                      {i < arr.length - 1 && <div style={{ width: 0.5, flex: 1, background: "#E0D5C4", marginTop: 4 }} />}
                    </div>
                    <div style={{ fontSize: 13, color: isCurrent ? "#2A1F14" : "#6B5D4F", fontWeight: isCurrent ? 500 : 300, lineHeight: 1.5, letterSpacing: 0.2 }}>{log.event}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "passport" && (
          <div>
            <PassportCard batch={batch} />
            <div style={{ marginTop: 20, padding: "24px 28px", border: "0.5px solid #E0D5C4", borderRadius: 2 }}>
              <div style={{ fontSize: 9, letterSpacing: 3, color: "#9B8E7E", textTransform: "uppercase", fontWeight: 500, marginBottom: 20 }}>Verified Sustainability Claims</div>
              {[
                { icon: "sun", claim: "100% Renewable Energy Production", status: "Verified", detail: "All energy consumed during growth and finishing sourced from certified RECs — wind and solar mix" },
                { icon: "globe", claim: "Zero Carbon Manufacturing", status: "Verified", detail: "Scope 1 and Scope 2 emissions fully offset through verified renewable energy certificates" },
                { icon: "leaf", claim: "Certified Organic Substrate", status: "Verified", detail: "Agricultural waste substrate sourced exclusively from certified organic farming operations" },
                { icon: "recycle", claim: "Fully Biodegradable Material", status: "Verified", detail: "Independent laboratory testing confirms complete decomposition within 90 days under industrial composting" },
                { icon: "doc", claim: "EU Digital Product Passport Compliant", status: batch.certifications.includes("GOTS Certified") ? "Compliant" : "In Preparation", detail: "Ahead of the 2030 EU mandate — full traceability documentation embedded in every sheet delivered" },
              ].map((v, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 0", borderBottom: i < arr.length - 1 ? "0.5px solid #EDE8E0" : "none" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, border: "0.5px solid #E0D5C4", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                    <Icon name={v.icon} size={14} color="#6B5D4F" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: 0.3, color: "#2A1F14" }}>{v.claim}</div>
                    <div style={{ fontSize: 11, color: "#9B8E7E", marginTop: 4, lineHeight: 1.6, fontWeight: 300 }}>{v.detail}</div>
                  </div>
                  <div style={{ padding: "5px 14px", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600, flexShrink: 0, color: v.status === "Verified" || v.status === "Compliant" ? "#5B7B4A" : "#8F7B5B", border: `0.5px solid ${v.status === "Verified" || v.status === "Compliant" ? "rgba(91,123,74,0.25)" : "rgba(143,123,91,0.25)"}`, borderRadius: 1 }}>{v.status}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: "20px 28px", background: "#F0EBE3", borderRadius: 2, fontSize: 11, color: "#9B8E7E", lineHeight: 1.7, fontWeight: 300 }}>
              This product passport accompanies every material shipment from Fungi Foundry. Brand partners may embed or reference this passport in their own consumer-facing products via the QR code provided with each batch. All claims are independently verifiable.
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: "20px 32px", borderTop: "0.5px solid #E0D5C4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 9, letterSpacing: 3, color: "#B8ADA0", textTransform: "uppercase" }}>Fungi Foundry — From Fungi to Fashion</span>
        <span style={{ fontSize: 9, letterSpacing: 2, color: "#B8ADA0" }}>All data independently verified</span>
      </div>
    </div>
  );
}
