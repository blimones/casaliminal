import { useState, useEffect } from "react";

const SERVICE_OPTIONS = [
  { id: "walls",    label: "Walls Only",       sub: "SURFACE WORK",            desc: "Every wall, fresh coat throughout" },
  { id: "ceilings", label: "Ceilings Only",     sub: "OVERHEAD WORK",           desc: "All ceilings repainted" },
  { id: "trim",     label: "Trim & Doors Only", sub: "ARCHITECTURAL DETAIL",    desc: "Baseboards, frames & doors" },
  { id: "full",     label: "Full Unit Paint",   sub: "COMPLETE TRANSFORMATION", desc: "Walls, ceilings & trim — total reset" },
];

const unitTypes = ["Studio", "1 Bed / 1 Bath", "2 Bed / 1 Bath", "2 Bed / 2 Bath", "3 Bed / 2 Bath", "Other"];
const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"];
const steps = ["SERVICE", "PROPERTY", "SCHEDULE", "CONFIRM"];

export default function App() {
  const [step, setStep] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    service: null, unitType: "", address: "", notes: "",
    date: "", time: "", name: "", phone: "", email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canNext = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.unitType && !!form.address;
    if (step === 2) return !!form.date && !!form.time;
    if (step === 3) return !!form.name && !!form.phone;
    return false;
  };

  const sel = SERVICE_OPTIONS.find(s => s.id === form.service);

  return (
    <div style={S.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, textarea, button { font-family: inherit; }
        input[type="date"]::-webkit-calendar-picker-indicator { opacity: 0.4; cursor: pointer; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        .fade-in { animation: fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) both; }
        .card-in { animation: cardIn 0.55s cubic-bezier(0.16,1,0.3,1) both; }
        .svc-opt:hover { background: #F5EFE4 !important; }
        .pill-opt:hover { background: #EDE5D8 !important; border-color: #1C1C1C !important; }
        .slot-opt:hover { background: #EDE5D8 !important; border-color: #1C1C1C !important; }
        .btn-primary:hover { background: #333 !important; }
        .btn-back:hover { color: #1C1C1C !important; }
        input:focus, textarea:focus { border-color: #1C1C1C !important; outline: none; }
      `}</style>

      <div style={S.bg}>
        <div style={S.stripes} />
        <div style={S.checkOverlay} />
      </div>

      {submitted ? (
        <SuccessCard sel={sel} form={form} onReset={() => {
          setSubmitted(false); setStep(0);
          setForm({ service: null, unitType: "", address: "", notes: "", date: "", time: "", name: "", phone: "", email: "" });
        }} />
      ) : (
        <div style={{ ...S.outer, opacity: mounted ? 1 : 0, transition: "opacity 0.6s" }}>
          <div style={S.eyebrow} className="fade-in">
            <span style={S.eyebrowText}>CASA LIMINAL</span>
            <span style={S.eyebrowDot}>·</span>
            <span style={S.eyebrowText}>PAINT SERVICES</span>
          </div>

          <div style={S.card} className="card-in">
            <div style={S.cardTop}>
              <div style={S.cardEyebrow}>STEP {String(step + 1).padStart(2, "0")} OF 04</div>
              <h1 style={S.cardTitle}>{["SELECT YOUR\nSERVICE", "PROPERTY\nDETAILS", "SCHEDULE\nYOUR DATE", "CONFIRM\nBOOKING"][step]}</h1>
              <div style={S.divider} />
            </div>

            <div style={S.progress}>
              {steps.map((s, i) => (
                <div key={s} style={S.progressItem}>
                  <div style={{ ...S.progressBar, background: i <= step ? "#1C1C1C" : "#DDD5C8" }} />
                  <span style={{ ...S.progressLabel, color: i === step ? "#1C1C1C" : i < step ? "#9A8F82" : "#C5BDB3" }}>
                    {i < step ? "✓" : s}
                  </span>
                </div>
              ))}
            </div>

            <div className="fade-in" key={step} style={{ animationDelay: "0.1s" }}>

              {step === 0 && (
                <div style={S.svcList}>
                  {SERVICE_OPTIONS.map((sv) => (
                    <div key={sv.id} className="svc-opt"
                      onClick={() => update("service", sv.id)}
                      style={{
                        ...S.svcOpt,
                        background: form.service === sv.id ? "#F0E8DA" : "#FAF6EF",
                        borderColor: form.service === sv.id ? "#1C1C1C" : "#DDD5C8",
                      }}>
                      <div style={S.svcLeft}>
                        <div style={S.svcSub}>{sv.sub}</div>
                        <div style={S.svcName}>{sv.label}</div>
                        <div style={S.svcDesc}>{sv.desc}</div>
                      </div>
                      <div style={S.svcRight}>
                        <div style={{ ...S.svcDot, borderColor: "#1C1C1C", background: form.service === sv.id ? "#1C1C1C" : "transparent" }}>
                          {form.service === sv.id && <span style={{ color: "#FAF6EF", fontSize: 10 }}>✓</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div>
                  <FL>Unit Type</FL>
                  <div style={S.pillWrap}>
                    {unitTypes.map(u => (
                      <div key={u} className="pill-opt" onClick={() => update("unitType", u)}
                        style={{ ...S.pill, ...(form.unitType === u ? S.pillOn : {}) }}>{u}</div>
                    ))}
                  </div>

                  {form.unitType && (
                    <div style={S.infoBox}>
                      <div style={S.infoLabel}>FREE ON-SITE ESTIMATE</div>
                      <div style={S.infoText}>
                        Pricing is provided after a quick on-site walkthrough. We'll confirm your quote before any work begins — no surprises.
                      </div>
                    </div>
                  )}

                  <FL>Property Address</FL>
                  <input style={S.inp} placeholder="123 Oak Lane, Unit 4B" value={form.address} onChange={e => update("address", e.target.value)} />
                  <FL>Painter Notes <Opt /></FL>
                  <textarea style={{ ...S.inp, height: 90, resize: "none" }}
                    placeholder="Sheen preference, accent walls, patching notes..."
                    value={form.notes} onChange={e => update("notes", e.target.value)} />
                </div>
              )}

              {step === 2 && (
                <div>
                  <FL>Preferred Date</FL>
                  <input type="date" style={S.inp} value={form.date} onChange={e => update("date", e.target.value)} />
                  <FL>Arrival Window</FL>
                  <div style={S.slotWrap}>
                    {timeSlots.map(t => (
                      <div key={t} className="slot-opt" onClick={() => update("time", t)}
                        style={{ ...S.slot, ...(form.time === t ? S.slotOn : {}) }}>{t}</div>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <FL>Full Name</FL>
                  <input style={S.inp} placeholder="Your name" value={form.name} onChange={e => update("name", e.target.value)} />
                  <FL>Phone</FL>
                  <input style={S.inp} placeholder="(555) 000-0000" value={form.phone} onChange={e => update("phone", e.target.value)} />
                  <FL>Email <Opt /></FL>
                  <input style={S.inp} placeholder="you@company.com" value={form.email} onChange={e => update("email", e.target.value)} />
                  <div style={S.summary}>
                    <div style={S.sumHead}>BOOKING SUMMARY</div>
                    <SR l="Service" v={sel?.label} />
                    <SR l="Unit Type" v={form.unitType} />
                    <SR l="Address" v={form.address} />
                    <SR l="Date & Time" v={`${form.date} · ${form.time}`} />
                    <div style={S.finalNote}>
                      Pricing confirmed after on-site walkthrough. No work begins without your approval.
                    </div>
                  </div>
                </div>
              )}

              <div style={S.nav}>
                {step > 0 && (
                  <button className="btn-back" style={S.btnBack} onClick={() => setStep(step - 1)}>← BACK</button>
                )}
                <div style={{ flex: 1 }} />
                <button className="btn-primary"
                  style={{ ...S.btnPrimary, opacity: canNext() ? 1 : 0.3, cursor: canNext() ? "pointer" : "not-allowed" }}
                  disabled={!canNext()}
                  onClick={() => step < 3 ? setStep(step + 1) : setSubmitted(true)}>
                  {step < 3 ? "CONTINUE →" : "SUBMIT BOOKING"}
                </button>
              </div>
            </div>
          </div>

          <div style={S.handle} className="fade-in">
            <span style={S.handleText}>@CASALIMINAL</span>
            <span style={S.handleArrow}>→</span>
          </div>
        </div>
      )}
    </div>
  );
}

function SuccessCard({ sel, form, onReset }) {
  return (
    <div style={S.outer} className="card-in">
      <div style={S.card}>
        <div style={S.cardTop}>
          <div style={S.cardEyebrow}>BOOKING CONFIRMED</div>
          <h1 style={S.cardTitle}>{"YOUR REQUEST\nIS SUBMITTED"}</h1>
          <div style={S.divider} />
        </div>
        <p style={{ fontFamily: "'Montserrat'", fontSize: 11, color: "#9A8F82", letterSpacing: "0.08em", marginBottom: 28, lineHeight: 1.9 }}>
          WE WILL CONFIRM WITHIN 2 HOURS<br />VIA PHONE OR EMAIL.
        </p>
        <div style={S.summary}>
          <div style={S.sumHead}>YOUR BOOKING</div>
          <SR l="Service" v={sel?.label} />
          <SR l="Unit" v={form.unitType} />
          <SR l="Address" v={form.address} />
          <SR l="Scheduled" v={`${form.date} · ${form.time}`} />
          <SR l="Contact" v={form.name} />
          <div style={S.finalNote}>Pricing confirmed after on-site walkthrough.</div>
        </div>
        <div style={{ ...S.nav, justifyContent: "center" }}>
          <button className="btn-primary" style={S.btnPrimary} onClick={onReset}>BOOK ANOTHER UNIT</button>
        </div>
      </div>
      <div style={S.handle}>
        <span style={S.handleText}>@CASALIMINAL</span>
        <span style={S.handleArrow}>→</span>
      </div>
    </div>
  );
}

function FL({ children }) {
  return <div style={{ fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.2em", color: "#9A8F82", marginTop: 22, marginBottom: 9, fontWeight: 500 }}>{children}</div>;
}
function Opt() {
  return <span style={{ fontFamily: "'Montserrat'", fontSize: 10, color: "#C5BDB3", textTransform: "none", letterSpacing: 0, fontWeight: 300 }}> (optional)</span>;
}
function SR({ l, v }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "9px 0", borderBottom: "1px solid #E8E0D4" }}>
      <span style={{ fontFamily: "'Montserrat'", fontSize: 9, letterSpacing: "0.2em", color: "#9A8F82", fontWeight: 500 }}>{l}</span>
      <span style={{ fontFamily: "'Cormorant', serif", fontSize: 16, color: "#1C1C1C" }}>{v}</span>
    </div>
  );
}

const STRIPE = "#8FA3C8";
const STRIPE_LIGHT = "#B8C8E0";

const S = {
  root: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px", position: "relative", fontFamily: "'Montserrat', sans-serif", overflow: "hidden" },
  bg: { position: "fixed", inset: 0, zIndex: 0 },
  stripes: { position: "absolute", inset: 0, background: `repeating-linear-gradient(90deg, ${STRIPE} 0px, ${STRIPE} 80px, ${STRIPE_LIGHT} 80px, ${STRIPE_LIGHT} 160px)` },
  checkOverlay: { position: "absolute", inset: 0, backgroundImage: `linear-gradient(0deg, ${STRIPE}88 0px, ${STRIPE}88 80px, transparent 80px, transparent 160px)`, backgroundSize: "160px 160px", mixBlendMode: "multiply", opacity: 0.5 },
  outer: { position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", width: "100%" },
  eyebrow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 20 },
  eyebrowText: { fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.22em", color: "#FAF6EF", fontWeight: 500 },
  eyebrowDot: { color: "#FAF6EF", opacity: 0.5, fontSize: 16 },
  card: { background: "#FAF6EF", border: "1.5px solid #1C1C1C", borderRadius: 0, padding: "40px 36px 32px", width: "100%", maxWidth: 460, boxShadow: "8px 8px 0px #1C1C1C44" },
  cardTop: { marginBottom: 28 },
  cardEyebrow: { fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.28em", color: "#9A8F82", fontWeight: 500, marginBottom: 14 },
  cardTitle: { fontFamily: "'Cormorant', serif", fontSize: 44, fontWeight: 300, color: "#1C1C1C", lineHeight: 1.0, letterSpacing: "-0.01em", whiteSpace: "pre-line" },
  divider: { width: "100%", height: 1, background: "#DDD5C8", marginTop: 22 },
  progress: { display: "flex", gap: 0, marginBottom: 28, marginTop: 20 },
  progressItem: { flex: 1, display: "flex", flexDirection: "column", gap: 6 },
  progressBar: { height: 2, transition: "background 0.3s" },
  progressLabel: { fontFamily: "'Montserrat'", fontSize: 8, letterSpacing: "0.2em", fontWeight: 500, transition: "color 0.3s", paddingLeft: 2 },
  svcList: { display: "flex", flexDirection: "column", gap: 10 },
  svcOpt: { display: "flex", alignItems: "center", padding: "16px 18px", border: "1px solid", cursor: "pointer", transition: "all 0.2s", gap: 16 },
  svcLeft: { flex: 1 },
  svcSub: { fontFamily: "'Montserrat'", fontSize: 8, letterSpacing: "0.22em", color: "#9A8F82", fontWeight: 500, marginBottom: 4 },
  svcName: { fontFamily: "'Cormorant', serif", fontSize: 20, color: "#1C1C1C", marginBottom: 3 },
  svcDesc: { fontFamily: "'Montserrat'", fontSize: 10, color: "#9A8F82", letterSpacing: "0.04em" },
  svcRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 },
  svcDot: { width: 18, height: 18, borderRadius: "50%", border: "1.5px solid", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" },
  infoBox: { background: "#F0E8DA", border: "1px solid #DDD5C8", padding: "16px 18px", marginTop: 20 },
  infoLabel: { fontFamily: "'Montserrat'", fontSize: 9, letterSpacing: "0.22em", color: "#9A8F82", fontWeight: 500, marginBottom: 8 },
  infoText: { fontFamily: "'Montserrat'", fontSize: 11, color: "#6A5F52", letterSpacing: "0.03em", lineHeight: 1.8 },
  pillWrap: { display: "flex", flexWrap: "wrap", gap: 8 },
  pill: { padding: "8px 14px", border: "1px solid #DDD5C8", background: "#FAF6EF", fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.1em", color: "#6A5F52", cursor: "pointer", transition: "all 0.2s" },
  pillOn: { background: "#1C1C1C", border: "1px solid #1C1C1C", color: "#FAF6EF" },
  inp: { width: "100%", padding: "13px 14px", background: "#FAF6EF", border: "1px solid #DDD5C8", borderRadius: 0, color: "#1C1C1C", fontSize: 13, fontFamily: "'Montserrat'", letterSpacing: "0.03em", transition: "border-color 0.2s" },
  slotWrap: { display: "flex", flexWrap: "wrap", gap: 8 },
  slot: { padding: "9px 14px", border: "1px solid #DDD5C8", background: "#FAF6EF", fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.1em", color: "#6A5F52", cursor: "pointer", transition: "all 0.2s" },
  slotOn: { background: "#1C1C1C", border: "1px solid #1C1C1C", color: "#FAF6EF" },
  summary: { background: "#F0E8DA", border: "1px solid #DDD5C8", padding: "18px 20px", marginTop: 24 },
  sumHead: { fontFamily: "'Montserrat'", fontSize: 9, letterSpacing: "0.25em", color: "#9A8F82", fontWeight: 500, marginBottom: 12 },
  finalNote: { fontFamily: "'Montserrat'", fontSize: 9, color: "#9A8F82", letterSpacing: "0.04em", lineHeight: 1.7, paddingTop: 10 },
  nav: { display: "flex", alignItems: "center", marginTop: 28, paddingTop: 24, borderTop: "1px solid #DDD5C8", gap: 16 },
  btnPrimary: { fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.22em", fontWeight: 600, background: "#1C1C1C", color: "#FAF6EF", border: "none", padding: "14px 28px", cursor: "pointer", transition: "background 0.2s" },
  btnBack: { fontFamily: "'Montserrat'", fontSize: 10, letterSpacing: "0.18em", fontWeight: 500, color: "#9A8F82", background: "none", border: "none", cursor: "pointer", transition: "color 0.2s" },
  handle: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 460, padding: "14px 4px 0" },
  handleText: { fontFamily: "'Montserrat'", fontSize: 9, letterSpacing: "0.28em", color: "#FAF6EF", fontWeight: 500, opacity: 0.8 },
  handleArrow: { color: "#FAF6EF", opacity: 0.6, fontSize: 14 },
};
