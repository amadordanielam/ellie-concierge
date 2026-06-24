"use client";
import { useState } from "react";

const SVCS = [
  { id: "hk", n: "Housekeeping", i: "🧹", p: "From $180" },
  { id: "tr", n: "Airport Transfer", i: "🚗", p: "From $95" },
  { id: "ch", n: "Private Chef", i: "🍽", p: "From $350" },
  { id: "bt", n: "Bartender", i: "🍸", p: "From $200" },
  { id: "yo", n: "Yoga & Wellness", i: "🧘", p: "From $120" },
  { id: "bp", n: "Beach Picnic", i: "🏖", p: "From $280" },
  { id: "gr", n: "Grocery Stocking", i: "🛒", p: "From $75" },
  { id: "ev", n: "Event Planning", i: "🎉", p: "Quote required" },
  { id: "cu", n: "Custom Request", i: "✨", p: "Quote required" },
];

const VENDORS = [
  { id: "v1", n: "Maria Santos", s: "Housekeeping", r: 4.9, j: 87 },
  { id: "v2", n: "Caribbean Transfers", s: "Airport Transport", r: 4.8, j: 142 },
  { id: "v3", n: "Chef Marco Rossi", s: "Private Chef", r: 5.0, j: 63 },
  { id: "v4", n: "Lily Wellness Co.", s: "Yoga & Wellness", r: 4.9, j: 54 },
  { id: "v5", n: "Palm Beach Picnics", s: "Beach Experiences", r: 4.7, j: 39 },
];

const SM: Record<string, { l: string; c: string; bg: string }> = {
  requested: { l: "Requested", c: "#3B6AD4", bg: "#EEF4FF" },
  reviewing: { l: "Reviewing", c: "#A0740A", bg: "#FFF8E6" },
  "quote-sent": { l: "Quote Sent", c: "#7B44C4", bg: "#F5EEFF" },
  confirmed: { l: "Confirmed", c: "#2E5C3E", bg: "#EAF2EC" },
  "vendor-assigned": { l: "Vendor Assigned", c: "#1A7AAF", bg: "#E6F6FF" },
  completed: { l: "Completed", c: "#4A7C59", bg: "#EAF2EC" },
  canceled: { l: "Canceled", c: "#C0403A", bg: "#FFF0F0" },
};

const C = {
  pink: "#C97088", pinkD: "#A85570", pinkL: "#FAF0F3", pinkLL: "#FEF8FA", pinkM: "#E8B4C0",
  green: "#4A7C59", greenD: "#2E5C3E", greenL: "#EAF2EC", greenM: "#7AAF8A",
  cream: "#FFFDF9", sand: "#FDF5EC", bdr: "#F0DDE4", bdr2: "#E0C8D2",
  wh: "#FFFFFF", ink: "#3D2430", inkM: "#7A5060", inkL: "#B08898",
};

const MY_REQS = [
  { id: "R-001", g: "Charlotte H.", u: "14B", svc: "Private Chef", date: "Jul 5", time: "7:00 PM", guests: 8, status: "vendor-assigned", urg: "normal", amt: 680, dep: 340, paid: true, vendor: "v3", notes: "Dinner for 8. Shellfish allergy. Mediterranean menu.", msgs: [
    { id: 1, f: "ellie", t: "Hello Charlotte! Chef Marco is confirmed for your evening.", ts: "2 days ago" },
    { id: 2, f: "me", t: "Please note the shellfish allergy for one guest.", ts: "2 days ago" },
    { id: 3, f: "ellie", t: "Noted and flagged. Deposit invoice is attached.", ts: "1 day ago" },
  ]},
  { id: "R-002", g: "Charlotte H.", u: "14B", svc: "Yoga & Wellness", date: "Jul 3", time: "7:30 AM", guests: 2, status: "confirmed", urg: "normal", amt: 180, dep: 90, paid: true, vendor: "v4", notes: "Morning flow for two. Terrace preferred.", msgs: [] },
  { id: "R-005", g: "Charlotte H.", u: "14B", svc: "Beach Picnic", date: "Jul 4", time: "12:00 PM", guests: 4, status: "quote-sent", urg: "normal", amt: 420, dep: 210, paid: false, vendor: null, notes: "Anniversary picnic. Champagne and florals.", msgs: [
    { id: 1, f: "ellie", t: "A luxe picnic with florals and champagne is ready. See quote attached.", ts: "1 day ago" },
  ]},
];

const ALL_REQS = [...MY_REQS,
  { id: "R-003", g: "Isabelle D.", u: "22C", svc: "Housekeeping", date: "Jul 2", time: "10:00 AM", guests: 0, status: "completed", urg: "low", amt: 220, dep: 220, paid: true, vendor: "v1", notes: "Deep clean before arrival.", msgs: [] },
  { id: "R-004", g: "Oliver C.", u: "101", svc: "Airport Transfer", date: "Jul 7", time: "2:15 PM", guests: 3, status: "reviewing", urg: "high", amt: null, dep: null, paid: false, vendor: null, notes: "PBI arrival. 3 pax, 5 bags. Black SUV.", msgs: [{ id: 1, f: "ellie", t: "Hi Oliver! Confirming availability — quote within the hour.", ts: "5h ago" }] },
  { id: "R-006", g: "Theodore M.", u: "7F", svc: "Custom Request", date: "Jul 10", time: "TBD", guests: 12, status: "requested", urg: "normal", amt: null, dep: null, paid: false, vendor: null, notes: "Cocktail party for 12. Staffing, florals, décor.", msgs: [] },
];

function Av({ name, size = 28 }: { name: string; size?: number }) {
  const ini = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const cs = [C.pink, C.green, "#C9A86C", "#7B4EA0", "#2E7FAF"];
  const c = cs[name.charCodeAt(0) % cs.length];
  return <div style={{ width: size, height: size, borderRadius: "50%", background: c + "22", color: c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.36, fontWeight: 600, flexShrink: 0 }}>{ini}</div>;
}

function Bdg({ status }: { status: string }) {
  const x = SM[status] || { l: status, c: C.pink, bg: C.pinkL };
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 500, padding: "3px 9px", borderRadius: 20, background: x.bg, color: x.c }}>
    <span style={{ width: 4, height: 4, borderRadius: "50%", background: "currentColor", opacity: 0.6, display: "inline-block" }} />{x.l}
  </span>;
}

function Landing({ onEnter, onStaff }: { onEnter: () => void; onStaff: () => void }) {
  const chips = [
    { i: "🍽", l: "Private Chef" }, { i: "🧘", l: "Wellness" },
    { i: "🏖", l: "Beach Picnic" }, { i: "🚗", l: "Airport Transfer" },
    { i: "🧹", l: "Housekeeping" }, { i: "✨", l: "Custom" },
  ];
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: C.cream, fontFamily: "Georgia, serif" }}>
      <nav style={{ padding: "28px 40px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 400, letterSpacing: "0.12em", color: C.ink }}>
          ellie<span style={{ color: C.pink }}>.</span>
        </div>
        <button onClick={onStaff} style={{ background: "none", border: "none", fontSize: 11, color: C.inkL, letterSpacing: "0.06em", cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>
          Staff access
        </button>
      </nav>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px 20px", maxWidth: 580 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: C.pinkM, marginBottom: 20, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>
          Private Concierge · Palm Beach & New York
        </div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 56, fontWeight: 300, lineHeight: 1.06, color: C.ink, letterSpacing: "-0.02em", marginBottom: 20 }}>
          Every detail,<br /><em style={{ color: C.pink }}>perfectly arranged.</em>
        </h1>
        <p style={{ fontSize: 15, color: C.inkM, fontWeight: 300, lineHeight: 1.8, maxWidth: 380, marginBottom: 36, fontFamily: "system-ui, sans-serif" }}>
          Enter your unit code or email to access your private concierge portal — available day and night.
        </p>
        <div style={{ maxWidth: 420 }}>
          <div style={{ display: "flex", border: `1.5px solid ${C.bdr2}`, borderRadius: 12, overflow: "hidden", background: C.wh, marginBottom: 10 }}>
            <input
              placeholder="Unit code or email address…"
              onKeyDown={(e) => e.key === "Enter" && onEnter()}
              style={{ flex: 1, border: "none", padding: "15px 20px", fontSize: 14, background: "transparent", color: C.ink, outline: "none", fontFamily: "system-ui, sans-serif" }}
            />
            <button onClick={onEnter} style={{ background: C.pink, color: "#fff", border: "none", padding: "15px 26px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>
              Enter
            </button>
          </div>
          <p style={{ fontSize: 11, color: C.inkL, margin: 0, fontFamily: "system-ui, sans-serif" }}>
            No password needed —{" "}
            <span onClick={onEnter} style={{ color: C.pink, cursor: "pointer", textDecoration: "underline dotted" }}>send me a magic link</span>.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 36, paddingTop: 28, borderTop: `1px solid ${C.bdr}` }}>
          {chips.map((c) => (
            <button key={c.l} onClick={onEnter} style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "transparent", border: `1px solid ${C.bdr2}`, borderRadius: 100, padding: "8px 16px", fontSize: 12, color: C.inkM, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>
              <span style={{ fontSize: 15 }}>{c.i}</span>{c.l}
            </button>
          ))}
        </div>
      </div>

      <footer style={{ padding: "16px 40px", borderTop: `1px solid ${C.bdr}` }}>
        <div style={{ display: "flex", gap: 28, marginBottom: 14 }}>
          {["Available 7am – 11pm", "Response within 2 hours", "No payment until you approve"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: C.green }} />{t}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, paddingTop: 14, borderTop: `1px solid ${C.bdr}` }}>
          <img
            src="/ellie-logo.png"
            alt="ellie"
            style={{ width: 30, height: 30, borderRadius: "50%", border: `1.5px solid ${C.pinkM}`, objectFit: "cover" }}
          />
          <span style={{ fontFamily: "Georgia, serif", fontSize: 12, color: C.inkL, letterSpacing: "0.06em" }}>
            powered by ellie.
          </span>
        </div>
      </footer>
    </div>
  );
}

function StaffGate({ onLogin, onBack }: { onLogin: (r: string) => void; onBack: () => void }) {
  const [role, setRole] = useState("admin");
  const roles = [
    { id: "admin", ic: "🌸", n: "Ellie Admin", d: "Requests, vendors & revenue" },
    { id: "manager", ic: "🏡", n: "Property Manager", d: "Building activity & reports" },
    { id: "vendor", ic: "🌿", n: "Vendor", d: "Assigned jobs & schedule" },
  ];
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.sand, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 18, padding: "40px 36px", width: "100%", maxWidth: 360 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", fontSize: 11, color: C.inkL, cursor: "pointer", padding: 0, marginBottom: 28, fontFamily: "system-ui, sans-serif" }}>
          ← Resident portal
        </button>
        <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: C.pink, marginBottom: 8, fontWeight: 500 }}>Staff & Partner Access</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 300, color: C.ink, marginBottom: 24 }}>Sign in</h2>
        {roles.map((r) => (
          <div key={r.id} onClick={() => setRole(r.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 15px", border: `1.5px solid ${role === r.id ? C.pink : C.bdr}`, borderRadius: 11, cursor: "pointer", marginBottom: 9, background: role === r.id ? C.pinkLL : C.wh }}>
            <span style={{ fontSize: 20 }}>{r.ic}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.ink }}>{r.n}</div>
              <div style={{ fontSize: 11, color: C.inkL, marginTop: 1 }}>{r.d}</div>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 20 }}>
          <label style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkM, display: "block", marginBottom: 5, fontWeight: 500 }}>Email</label>
          <input type="email" placeholder="your@email.com" style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 9, padding: "11px 14px", fontSize: 13, outline: "none", marginBottom: 10, display: "block", fontFamily: "system-ui, sans-serif" }} />
          <label style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkM, display: "block", marginBottom: 5, fontWeight: 500 }}>Password</label>
          <input type="password" placeholder="••••••••" style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 9, padding: "11px 14px", fontSize: 13, outline: "none", marginBottom: 16, display: "block", fontFamily: "system-ui, sans-serif" }} />
          <button onClick={() => onLogin(role)} style={{ width: "100%", background: C.pink, color: "#fff", border: "none", borderRadius: 9, padding: "12px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}

function ResidentPortal({ onLogout }: { onLogout: () => void }) {
  const [page, setPage] = useState("home");
  const [reqs, setReqs] = useState(MY_REQS);
  const [sel, setSel] = useState<any>(null);
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.cream }}>
      <div style={{ width: 200, background: C.wh, borderRight: `1.5px solid ${C.bdr}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 14px", borderBottom: `1px solid ${C.bdr}` }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, letterSpacing: "0.1em", color: C.ink }}>ellie<span style={{ color: C.pink }}>.</span></div>
          <div style={{ marginTop: 5, display: "inline-block", background: C.pinkL, color: C.pink, fontSize: 10, padding: "2px 10px", borderRadius: 20, fontWeight: 500 }}>Resident</div>
        </div>
        <nav style={{ flex: 1, padding: "12px 8px" }}>
          {[{ id: "home", ic: "🌸", l: "Home" }, { id: "request", ic: "✦", l: "New Request" }, { id: "bookings", ic: "📋", l: "My Bookings" }].map((n) => (
            <button key={n.id} onClick={() => setPage(n.id)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px", borderRadius: 8, fontSize: 13, color: page === n.id ? C.pink : C.inkM, border: "none", background: page === n.id ? C.pinkL : "transparent", width: "100%", textAlign: "left", cursor: "pointer", marginBottom: 2, fontFamily: "system-ui, sans-serif", fontWeight: page === n.id ? 500 : 400 }}>
              <span>{n.ic}</span>{n.l}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Av name="Charlotte H." size={28} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.ink }}>Charlotte H.</div>
              <div style={{ fontSize: 10, color: C.inkL }}>Unit 14B</div>
            </div>
            <button onClick={onLogout} style={{ marginLeft: "auto", background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 14 }}>⏏</button>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        {page === "home" && <ResHome reqs={reqs} onRequest={() => setPage("request")} onBookings={() => setPage("bookings")} onOpen={setSel} />}
        {page === "request" && <ReqFlow onBack={() => setPage("home")} onSubmit={(r: any) => { setReqs((rs) => [r, ...rs]); setPage("bookings"); }} />}
        {page === "bookings" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>My Bookings</div>
                <div style={{ fontSize: 11, color: C.inkL }}>All your requests</div>
              </div>
              <button onClick={() => setPage("request")} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>+ New Request</button>
            </div>
            <div style={{ padding: "18px 24px" }}>
              {reqs.map((r) => (
                <div key={r.id} onClick={() => setSel(r)} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "15px 17px", marginBottom: 11, cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 300, marginBottom: 4 }}>{r.svc}</div>
                      <div style={{ display: "flex", gap: 12 }}>
                        {["📅 " + r.date, "🕐 " + r.time].concat(r.guests > 0 ? ["👥 " + r.guests] : []).map((t, i) => (
                          <span key={i} style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <Bdg status={r.status} />
                  </div>
                  {r.amt && (
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.bdr}` }}>
                      <span style={{ fontSize: 12, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Total: <strong style={{ color: C.ink }}>${r.amt}</strong></span>
                      {r.paid
                        ? <span style={{ fontSize: 11, color: C.green, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>✓ Deposit paid</span>
                        : r.status === "quote-sent" && <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontFamily: "system-ui, sans-serif" }} onClick={(e) => e.stopPropagation()}>Pay ${r.dep}</button>
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {sel && <RequestModal req={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

function ResHome({ reqs, onRequest, onBookings, onOpen }: any) {
  const up = reqs.filter((r: any) => ["confirmed", "vendor-assigned"].includes(r.status));
  const ac = reqs.filter((r: any) => ["requested", "reviewing", "quote-sent"].includes(r.status));
  return (
    <div>
      <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px" }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Good morning, Charlotte.</div>
        <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Tuesday, June 23 · Unit 14B</div>
      </div>
      <div style={{ padding: "18px 24px" }}>
        <div style={{ background: C.pink, color: "#fff", borderRadius: 14, padding: "26px 28px", marginBottom: 20, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: 20, top: 12, fontSize: 60, opacity: 0.12 }}>🌴</div>
          <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,.6)", marginBottom: 8, fontFamily: "system-ui, sans-serif" }}>Your concierge</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300, marginBottom: 5 }}>What can we arrange?</h2>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginBottom: 18, fontFamily: "system-ui, sans-serif" }}>Day and night — every detail handled.</p>
          <div style={{ display: "flex", gap: 9 }}>
            <button onClick={onRequest} style={{ background: C.green, color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Request a Service</button>
            <button onClick={onBookings} style={{ background: "rgba(255,255,255,.16)", color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>View Bookings</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            {up.length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 8, fontFamily: "system-ui, sans-serif" }}>Upcoming</div>
                {up.map((r: any) => (
                  <div key={r.id} onClick={() => onOpen(r)} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 11, padding: "13px 15px", marginBottom: 8, cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2, fontFamily: "system-ui, sans-serif" }}>{r.svc}</div>
                        <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{r.date} · {r.time}</div>
                      </div>
                      <Bdg status={r.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {ac.length > 0 && (
              <div>
                <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 8, fontFamily: "system-ui, sans-serif" }}>In Progress</div>
                {ac.map((r: any) => (
                  <div key={r.id} onClick={() => onOpen(r)} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 11, padding: "13px 15px", marginBottom: 8, cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2, fontFamily: "system-ui, sans-serif" }}>{r.svc}</div>
                        <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{r.status === "quote-sent" ? "Quote ready for review" : "We're on it"}</div>
                      </div>
                      <Bdg status={r.status} />
                    </div>
                    {r.status === "quote-sent" && (
                      <div style={{ marginTop: 9, paddingTop: 9, borderTop: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>${r.amt} total</span>
                        <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontFamily: "system-ui, sans-serif" }} onClick={(e) => e.stopPropagation()}>Pay deposit — ${r.dep}</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {up.length === 0 && ac.length === 0 && (
              <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "36px 22px", textAlign: "center" }}>
                <div style={{ fontSize: 38, marginBottom: 12 }}>🌴</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 300, marginBottom: 5 }}>Nothing scheduled yet</div>
                <div style={{ fontSize: 12, color: C.inkL, marginBottom: 18, fontFamily: "system-ui, sans-serif" }}>Let us arrange your first experience.</div>
                <button onClick={onRequest} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Make a Request</button>
              </div>
            )}
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 8, fontFamily: "system-ui, sans-serif" }}>Services</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {SVCS.slice(0, 6).map((sv) => (
                <div key={sv.id} onClick={onRequest} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 10, padding: 12, cursor: "pointer" }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{sv.i}</div>
                  <div style={{ fontSize: 12, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{sv.n}</div>
                  <div style={{ fontSize: 10, color: C.inkL, marginTop: 1, fontFamily: "system-ui, sans-serif" }}>{sv.p}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReqFlow({ onBack, onSubmit }: { onBack: () => void; onSubmit: (r: any) => void }) {
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState<any>(null);
  const [form, setForm] = useState({ date: "", time: "", guests: "2", unit: "14B", notes: "", urg: "normal" });
  function submit() {
    onSubmit({ id: "R-" + Math.floor(Math.random() * 900 + 100), g: "Charlotte H.", u: form.unit, svc: svc?.n || "Custom", date: form.date || "TBD", time: form.time || "TBD", guests: parseInt(form.guests) || 1, status: "requested", urg: form.urg, amt: null, dep: null, paid: false, vendor: null, notes: form.notes, msgs: [{ id: 1, f: "ellie", t: "We've received your request and will be in touch shortly.", ts: "just now" }] });
  }
  const steps = ["Service", "Details", "Confirm"];
  return (
    <div>
      <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 13, fontFamily: "system-ui, sans-serif", marginBottom: 4, paddingLeft: 0 }}>← Back</button>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>New Request</div>
      </div>
      <div style={{ padding: "18px 24px", maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
          {steps.map((st, i) => [
            <div key={"c" + i} style={{ width: 24, height: 24, borderRadius: "50%", border: `2px solid ${i === step ? C.pink : i < step ? C.green : C.bdr2}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: i === step ? C.pink : i < step ? "#fff" : C.inkL, background: i < step ? C.green : C.wh, flexShrink: 0, fontFamily: "system-ui, sans-serif" }}>{i < step ? "✓" : i + 1}</div>,
            <span key={"l" + i} style={{ fontSize: 11, color: i === step ? C.pink : C.inkL, marginLeft: 5, fontWeight: i === step ? 500 : 400, whiteSpace: "nowrap", fontFamily: "system-ui, sans-serif" }}>{st}</span>,
            i < steps.length - 1 && <div key={"k" + i} style={{ flex: 1, height: 1, background: C.bdr, minWidth: 10, maxWidth: 36, margin: "0 5px" }} />,
          ])}
        </div>
        {step === 0 && (
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, marginBottom: 4 }}>What can Ellie arrange?</div>
            <div style={{ fontSize: 12, color: C.inkL, marginBottom: 14, fontFamily: "system-ui, sans-serif" }}>Select a service to get started</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10, marginBottom: 16 }}>
              {SVCS.map((sv) => (
                <div key={sv.id} onClick={() => setSvc(sv)} style={{ background: svc?.id === sv.id ? C.pinkLL : C.wh, border: `1.5px solid ${svc?.id === sv.id ? C.pink : C.bdr}`, borderRadius: 10, padding: "14px 10px", cursor: "pointer", textAlign: "center" }}>
                  <span style={{ fontSize: 22, display: "block", marginBottom: 6 }}>{sv.i}</span>
                  <span style={{ fontSize: 12, fontWeight: 500, display: "block", color: C.ink, fontFamily: "system-ui, sans-serif" }}>{sv.n}</span>
                  <span style={{ fontSize: 10, color: C.inkL, marginTop: 2, display: "block", fontFamily: "system-ui, sans-serif" }}>{sv.p}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", opacity: svc ? 1 : 0.4, fontFamily: "system-ui, sans-serif" }} disabled={!svc} onClick={() => setStep(1)}>Continue →</button>
            </div>
          </div>
        )}
        {step === 1 && (
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, marginBottom: 4 }}>Details</div>
            <div style={{ fontSize: 12, color: C.inkL, marginBottom: 14, fontFamily: "system-ui, sans-serif" }}>{svc?.n} · {svc?.p}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              {[["Date", "date", "date"], ["Time", "time", "time"], ["Guests", "guests", "number"], ["Unit", "unit", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkM, display: "block", marginBottom: 5, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{label}</label>
                  <input type={type} value={(form as any)[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", fontFamily: "system-ui, sans-serif" }} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkM, display: "block", marginBottom: 5, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Dietary needs, preferences, anything we should know…" style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", minHeight: 68, resize: "vertical", fontFamily: "system-ui, sans-serif" }} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkM, display: "block", marginBottom: 5, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Timing</label>
              <div style={{ display: "flex", gap: 7 }}>
                {[["high", "🔴 Urgent"], ["normal", "Standard"], ["low", "🟢 Flexible"]].map(([v, l]) => (
                  <button key={v} onClick={() => setForm((f) => ({ ...f, urg: v }))} style={{ flex: 1, padding: "8px 6px", border: `1.5px solid ${form.urg === v ? C.pink : C.bdr}`, borderRadius: 7, fontSize: 11, background: form.urg === v ? C.pinkL : C.wh, cursor: "pointer", color: form.urg === v ? C.pink : C.inkM, fontFamily: "system-ui, sans-serif" }}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => setStep(0)} style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "8px 15px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Back</button>
              <button onClick={() => setStep(2)} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Review →</button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, marginBottom: 4 }}>Confirm</div>
            <div style={{ fontSize: 12, color: C.inkL, marginBottom: 14, fontFamily: "system-ui, sans-serif" }}>We&apos;ll respond within 2 hours</div>
            <div style={{ background: C.sand, border: `1.5px solid ${C.bdr}`, borderRadius: 10, padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, marginBottom: 10, borderBottom: `1px solid ${C.bdr}` }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300 }}>{svc?.n}</div>
                <span style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{svc?.p}</span>
              </div>
              {[["Date", form.date || "TBD"], ["Time", form.time || "TBD"], ["Guests", form.guests], ["Unit", form.unit]].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0", fontFamily: "system-ui, sans-serif" }}>
                  <span style={{ color: C.inkL }}>{l}</span><span>{v}</span>
                </div>
              ))}
              {form.notes && <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${C.bdr}`, fontSize: 12, color: C.inkM, fontStyle: "italic", fontFamily: "system-ui, sans-serif" }}>&quot;{form.notes}&quot;</div>}
            </div>
            <div style={{ background: C.greenL, border: `1px solid ${C.greenM}`, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: C.greenD, marginBottom: 14, fontFamily: "system-ui, sans-serif" }}>
              🌿 No payment required until you approve the quote.
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => setStep(1)} style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "8px 15px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Back</button>
              <button onClick={submit} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Submit Request</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RequestModal({ req, onClose }: { req: any; onClose: () => void }) {
  const [msgs, setMsgs] = useState(req.msgs);
  const [mt, setMt] = useState("");
  function send() { if (!mt.trim()) return; setMsgs((m: any) => [...m, { id: Date.now(), f: "me", t: mt, ts: "just now" }]); setMt(""); }
  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()} style={{ position: "fixed", inset: 0, background: "rgba(61,36,48,.42)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 15, width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ padding: "16px 20px 12px", borderBottom: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between", background: C.pinkLL }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 300, color: C.ink }}>{req.svc}</div>
            <div style={{ marginTop: 5 }}><Bdg status={req.status} /></div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, color: C.inkL, cursor: "pointer" }}>×</button>
        </div>
        <div style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: 18, marginBottom: 14 }}>
            {[["Date", req.date], ["Time", req.time], ["Guests", req.guests || "—"]].map(([l, v]) => (
              <div key={l}>
                <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, marginBottom: 3, fontFamily: "system-ui, sans-serif" }}>{l}</div>
                <div style={{ fontSize: 13, fontFamily: "system-ui, sans-serif" }}>{v}</div>
              </div>
            ))}
          </div>
          {req.amt && (
            <div style={{ background: C.sand, border: `1.5px solid ${C.bdr}`, borderRadius: 10, padding: "13px 15px", marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0", fontFamily: "system-ui, sans-serif" }}><span>{req.svc}</span><span>${req.amt}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600, padding: "8px 0 0", borderTop: `1.5px solid ${C.bdr}`, marginTop: 6, fontFamily: "system-ui, sans-serif" }}><span>Total</span><span>${req.amt}</span></div>
              <div style={{ marginTop: 9, paddingTop: 9, borderTop: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: req.paid ? C.green : C.pink, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{req.paid ? "✓ Deposit paid" : `⏳ Pending — $${req.dep}`}</span>
                {!req.paid && <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Pay Now</button>}
              </div>
            </div>
          )}
          <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 300, marginBottom: 9 }}>Messages</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 180, overflowY: "auto", padding: "2px 0" }}>
            {msgs.length === 0
              ? <div style={{ fontSize: 12, color: C.inkL, padding: "8px 0", fontFamily: "system-ui, sans-serif" }}>No messages yet</div>
              : msgs.map((m: any) => (
                <div key={m.id} style={{ maxWidth: "80%", alignSelf: m.f === "ellie" ? "flex-start" : "flex-end", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "9px 12px", borderRadius: 10, fontSize: 12, lineHeight: 1.55, background: m.f === "ellie" ? C.sand : C.pink, color: m.f === "ellie" ? C.ink : "#fff", fontFamily: "system-ui, sans-serif" }}>{m.t}</div>
                  <div style={{ fontSize: 10, color: C.inkL, marginTop: 3, textAlign: m.f === "me" ? "right" : "left", fontFamily: "system-ui, sans-serif" }}>{m.f === "ellie" ? "Ellie" : "You"} · {m.ts}</div>
                </div>
              ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.bdr}` }}>
            <input placeholder="Message Ellie…" value={mt} onChange={(e) => setMt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} style={{ flex: 1, border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "8px 12px", fontSize: 12, outline: "none", color: C.ink, fontFamily: "system-ui, sans-serif" }} />
            <button onClick={send} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Send</button>
          </div>
        </div>
        <div style={{ padding: "10px 20px 16px", display: "flex", justifyContent: "flex-end", borderTop: `1px solid ${C.bdr}`, background: C.sand }}>
          <button onClick={onClose} style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

function AdminPortal({ onLogout }: { onLogout: () => void }) {
  const [page, setPage] = useState("dashboard");
  const [reqs] = useState(ALL_REQS);
  const [sel, setSel] = useState<any>(null);
  const [fs, setFs] = useState("");
  const total = reqs.filter((r) => r.paid).reduce((s, r) => s + (r.amt || 0), 0);
  const pending = reqs.filter((r) => ["requested", "reviewing"].includes(r.status)).length;
  const filtered = reqs.filter((r) => !fs || r.status === fs);
  const nav = [
    { id: "dashboard", ic: "🌸", l: "Dashboard" },
    { id: "requests", ic: "📋", l: "Requests" },
    { id: "services", ic: "✦", l: "Services" },
    { id: "vendors", ic: "🌿", l: "Vendors" },
    { id: "revenue", ic: "◎", l: "Revenue" },
  ];
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.cream }}>
      <div style={{ width: 200, background: C.wh, borderRight: `1.5px solid ${C.bdr}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 14px", borderBottom: `1px solid ${C.bdr}` }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, letterSpacing: "0.1em", color: C.ink }}>ellie<span style={{ color: C.pink }}>.</span></div>
          <div style={{ marginTop: 5, display: "inline-block", background: C.pinkL, color: C.pink, fontSize: 10, padding: "2px 10px", borderRadius: 20, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Admin</div>
        </div>
        <nav style={{ flex: 1, padding: "12px 8px" }}>
          {nav.map((n) => (
            <button key={n.id} onClick={() => setPage(n.id)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px", borderRadius: 8, fontSize: 13, color: page === n.id ? C.pink : C.inkM, border: "none", background: page === n.id ? C.pinkL : "transparent", width: "100%", textAlign: "left", cursor: "pointer", marginBottom: 2, fontFamily: "system-ui, sans-serif", fontWeight: page === n.id ? 500 : 400 }}>
              <span>{n.ic}</span>{n.l}
              {n.id === "requests" && pending > 0 && <span style={{ marginLeft: "auto", background: C.pink, color: "#fff", fontSize: 9, padding: "2px 6px", borderRadius: 8, fontWeight: 600 }}>{pending}</span>}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Av name="Ellie Team" size={28} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.ink, fontFamily: "system-ui, sans-serif" }}>Ellie Team</div>
              <div style={{ fontSize: 10, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Administrator</div>
            </div>
            <button onClick={onLogout} style={{ marginLeft: "auto", background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 14 }}>⏏</button>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto" }}>
        {page === "dashboard" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Dashboard</div>
                <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>June 23, 2025</div>
              </div>
              <button onClick={() => setPage("requests")} style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>View Requests</button>
            </div>
            <div style={{ padding: "18px 24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 12, marginBottom: 20 }}>
                {[["Revenue", `$${total.toLocaleString()}`, "↑ 22% this month"], ["Active", String(reqs.filter((r) => ["confirmed", "vendor-assigned"].includes(r.status)).length), `${pending} pending`], ["Properties", "3", "All active"], ["Completion", "97%", ""]].map(([l, v, c]) => (
                  <div key={l} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "13px 15px" }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>{l}</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300, lineHeight: 1, color: C.ink }}>{v}</div>
                    {c && <div style={{ fontSize: 11, color: C.green, marginTop: 3, fontFamily: "system-ui, sans-serif" }}>{c}</div>}
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>Requests</span>
                    <button onClick={() => setPage("requests")} style={{ background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 12, fontFamily: "system-ui, sans-serif" }}>View all</button>
                  </div>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead><tr>{["Guest", "Service", "Status"].map((h) => <th key={h} style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, padding: "8px 13px", background: C.sand, borderBottom: `1px solid ${C.bdr}`, textAlign: "left", fontFamily: "system-ui, sans-serif" }}>{h}</th>)}</tr></thead>
                    <tbody>
                      {reqs.slice(0, 5).map((r) => (
                        <tr key={r.id}>
                          <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontFamily: "system-ui, sans-serif" }}>
                            <div style={{ fontWeight: 500 }}>{r.g}</div>
                            <div style={{ fontSize: 10, color: C.inkL }}>Unit {r.u}</div>
                          </td>
                          <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontFamily: "system-ui, sans-serif" }}>{r.svc}</td>
                          <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}><Bdg status={r.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.bdr}` }}>
                      <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>Activity</span>
                    </div>
                    <div style={{ padding: "10px 16px" }}>
                      {[["New — Theodore M., cocktail party", "1 hour ago"], ["Deposit paid — Charlotte H.", "3 hours ago"], ["Quote sent — Sophia L., Beach Picnic", "Yesterday"]].map(([t, m]) => (
                        <div key={t} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: `1px solid ${C.bdr}` }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.pink, marginTop: 5, flexShrink: 0 }} />
                          <div>
                            <div style={{ fontSize: 12, color: C.ink, fontFamily: "system-ui, sans-serif" }}>{t}</div>
                            <div style={{ fontSize: 10, color: C.inkL, marginTop: 1, fontFamily: "system-ui, sans-serif" }}>{m}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.bdr}` }}>
                      <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>By Property</span>
                    </div>
                    <div style={{ padding: "14px 16px" }}>
                      {[["Property A", 840, 60, C.pink], ["Property B", 310, 25, C.green], ["Property C", 200, 15, "#C9A86C"]].map(([n, a, p, c]) => (
                        <div key={String(n)} style={{ marginBottom: 9 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3, fontFamily: "system-ui, sans-serif" }}>
                            <span>{n}</span><span style={{ fontWeight: 500 }}>${a}</span>
                          </div>
                          <div style={{ height: 5, background: C.bdr, borderRadius: 3, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${p}%`, background: String(c), borderRadius: 3 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "requests" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Requests</div>
                <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{filtered.length} shown</div>
              </div>
              <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>+ New</button>
            </div>
            <div style={{ padding: "18px 24px" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <input placeholder="Search…" style={{ width: 160, border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, outline: "none", fontFamily: "system-ui, sans-serif" }} />
                <select value={fs} onChange={(e) => setFs(e.target.value)} style={{ border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, outline: "none", fontFamily: "system-ui, sans-serif" }}>
                  <option value="">All Statuses</option>
                  {Object.entries(SM).map(([k, v]) => <option key={k} value={k}>{v.l}</option>)}
                </select>
                {fs && <button onClick={() => setFs("")} style={{ background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 12, fontFamily: "system-ui, sans-serif" }}>Clear</button>}
              </div>
              <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead><tr>{["Guest", "Service", "Date", "Status", "Amount", ""].map((h) => <th key={h} style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, padding: "8px 13px", background: C.sand, borderBottom: `1px solid ${C.bdr}`, textAlign: "left", fontFamily: "system-ui, sans-serif" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {filtered.map((r) => (
                      <tr key={r.id} style={{ cursor: "pointer" }} onClick={() => setSel(r)}>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <Av name={r.g} size={22} />
                            <div>
                              <div style={{ fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{r.g}</div>
                              <div style={{ fontSize: 10, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Unit {r.u}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontFamily: "system-ui, sans-serif" }}>{r.svc}</td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 11, fontFamily: "system-ui, sans-serif" }}>{r.date}</td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}><Bdg status={r.status} /></td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontFamily: "system-ui, sans-serif" }}>{r.amt ? `$${r.amt}` : "—"}</td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}>
                          <button style={{ background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 12, fontFamily: "system-ui, sans-serif" }}>Open →</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {page === "services" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Services</div>
              <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>+ Add</button>
            </div>
            <div style={{ padding: "18px 24px" }}>
              <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead><tr>{["Service", "Price", "Status", ""].map((h) => <th key={h} style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, padding: "8px 13px", background: C.sand, borderBottom: `1px solid ${C.bdr}`, textAlign: "left", fontFamily: "system-ui, sans-serif" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {SVCS.map((sv) => (
                      <tr key={sv.id}>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                            <span style={{ fontSize: 19 }}>{sv.i}</span>
                            <span style={{ fontSize: 12, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{sv.n}</span>
                          </div>
                        </td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 11, color: C.inkM, fontFamily: "system-ui, sans-serif" }}>{sv.p}</td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}><Bdg status="completed" /></td>
                        <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}><button style={{ background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 12, fontFamily: "system-ui, sans-serif" }}>Edit</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {page === "vendors" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Vendors</div>
              <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>+ Add</button>
            </div>
            <div style={{ padding: "18px 24px" }}>
              {VENDORS.map((v) => (
                <div key={v.id} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "15px 17px", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: C.greenL, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: C.greenD, fontFamily: "system-ui, sans-serif" }}>
                        {v.n.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{v.n}</div>
                        <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{v.s}</div>
                        <div style={{ fontSize: 11, color: C.green, marginTop: 2, fontFamily: "system-ui, sans-serif" }}>★ {v.r} · {v.j} jobs</div>
                      </div>
                    </div>
                    <button style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>View Jobs</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {page === "revenue" && (
          <div>
            <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Revenue</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "8px 15px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Export</button>
                <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Download</button>
              </div>
            </div>
            <div style={{ padding: "18px 24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 12, marginBottom: 20 }}>
                {[["Total", `$${total.toLocaleString()}`], ["Commission", `$${Math.round(total * 0.25).toLocaleString()}`, "Est. 25%"], ["Paid", String(ALL_REQS.filter((r) => r.paid).length)], ["Avg. Order", `$${Math.round(total / (ALL_REQS.filter((r) => r.paid).length || 1))}`]].map(([l, v, c]) => (
                  <div key={l} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "13px 15px" }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>{l}</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300, lineHeight: 1, color: C.ink }}>{v}</div>
                    {c && <div style={{ fontSize: 11, color: C.green, marginTop: 3, fontFamily: "system-ui, sans-serif" }}>{c}</div>}
                  </div>
                ))}
              </div>
              <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.bdr}` }}>
                  <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>Monthly Revenue</span>
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 90 }}>
                    {[3200, 4800, 4100, 6200, 5800, 7450].map((v, i) => (
                      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ fontSize: 9, color: C.inkL, marginBottom: 3, fontFamily: "system-ui, sans-serif" }}>${(v / 1000).toFixed(1)}k</div>
                        <div style={{ width: "100%", height: `${(v / 7450) * 70}px`, background: C.pinkL, borderRadius: "3px 3px 0 0", border: `1.5px solid ${C.pinkM}`, borderBottom: "none" }} />
                        <div style={{ fontSize: 9, color: C.inkL, marginTop: 5, fontFamily: "system-ui, sans-serif" }}>{["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {sel && (
          <div onClick={(e) => e.target === e.currentTarget && setSel(null)} style={{ position: "fixed", inset: 0, background: "rgba(61,36,48,.42)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
            <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 15, width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ padding: "16px 20px 12px", borderBottom: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between", background: C.pinkLL }}>
                <div>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 300, color: C.ink }}>{sel.id} — {sel.svc}</div>
                  <div style={{ marginTop: 5 }}><Bdg status={sel.status} /></div>
                </div>
                <button onClick={() => setSel(null)} style={{ background: "none", border: "none", fontSize: 20, color: C.inkL, cursor: "pointer" }}>×</button>
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>Guest</div>
                    <div style={{ fontSize: 13, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{sel.g}<br /><span style={{ fontSize: 11, color: C.inkL, fontWeight: 400 }}>Unit {sel.u}</span></div>
                  </div>
                  <div>
                    <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>Date & Time</div>
                    <div style={{ fontSize: 13, fontFamily: "system-ui, sans-serif" }}>{sel.date} · {sel.time}<br /><span style={{ fontSize: 11, color: C.inkL }}>{sel.guests} guests</span></div>
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>Notes</div>
                  <div style={{ background: C.sand, borderRadius: 8, padding: "10px 12px", fontSize: 12, lineHeight: 1.6, fontFamily: "system-ui, sans-serif" }}>{sel.notes}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
                  <div>
                    <label style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, display: "block", marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>Status</label>
                    <select defaultValue={sel.status} style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", fontFamily: "system-ui, sans-serif" }}>
                      {Object.entries(SM).map(([k, v]) => <option key={k} value={k}>{v.l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, fontWeight: 500, display: "block", marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>Vendor</label>
                    <select style={{ width: "100%", border: `1.5px solid ${C.bdr}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", fontFamily: "system-ui, sans-serif" }}>
                      <option>— Assign —</option>
                      {VENDORS.map((v) => <option key={v.id}>{v.n}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div style={{ padding: "10px 20px 16px", display: "flex", gap: 8, justifyContent: "flex-end", borderTop: `1px solid ${C.bdr}`, background: C.sand }}>
                <button onClick={() => setSel(null)} style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Cancel</button>
                <button style={{ background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ManagerPortal({ onLogout }: { onLogout: () => void }) {
  const rev = ALL_REQS.filter((r) => r.paid).reduce((s, r) => s + (r.amt || 0), 0);
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.cream }}>
      <div style={{ width: 200, background: C.wh, borderRight: `1.5px solid ${C.bdr}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 14px", borderBottom: `1px solid ${C.bdr}` }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, letterSpacing: "0.1em", color: C.ink }}>ellie<span style={{ color: C.pink }}>.</span></div>
          <div style={{ marginTop: 5, display: "inline-block", background: C.pinkL, color: C.pink, fontSize: 10, padding: "2px 10px", borderRadius: 20, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Manager</div>
        </div>
        <nav style={{ flex: 1, padding: "12px 8px" }}>
          {[{ ic: "🏡", l: "Overview" }, { ic: "📋", l: "Requests" }].map((n) => (
            <button key={n.l} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px", borderRadius: 8, fontSize: 13, color: C.inkM, border: "none", background: "transparent", width: "100%", textAlign: "left", cursor: "pointer", marginBottom: 2, fontFamily: "system-ui, sans-serif" }}>
              <span>{n.ic}</span>{n.l}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Av name="Alexandra W." size={28} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.ink, fontFamily: "system-ui, sans-serif" }}>Alexandra W.</div>
              <div style={{ fontSize: 10, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Property Manager</div>
            </div>
            <button onClick={onLogout} style={{ marginLeft: "auto", background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 14 }}>⏏</button>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>Property Overview</div>
            <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Building activity</div>
          </div>
          <button style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "8px 15px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Download Report</button>
        </div>
        <div style={{ padding: "18px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 12, marginBottom: 20 }}>
            {[["Revenue This Month", `$${rev.toLocaleString()}`, "Via Ellie"], ["Active Requests", String(ALL_REQS.filter((r) => !["completed", "canceled"].includes(r.status)).length), ""], ["Unit Engagement", "14%", "of units this month"]].map(([l, v, c]) => (
              <div key={l} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "13px 15px" }}>
                <div style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, marginBottom: 5, fontFamily: "system-ui, sans-serif" }}>{l}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300, lineHeight: 1, color: C.ink }}>{v}</div>
                {c && <div style={{ fontSize: 11, color: C.green, marginTop: 3, fontFamily: "system-ui, sans-serif" }}>{c}</div>}
              </div>
            ))}
          </div>
          <div style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.bdr}`, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>Unit Activity</span>
              <span style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Anonymized view</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr>{["Unit", "Service", "Date", "Status"].map((h) => <th key={h} style={{ fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", color: C.inkL, fontWeight: 500, padding: "8px 13px", background: C.sand, borderBottom: `1px solid ${C.bdr}`, textAlign: "left", fontFamily: "system-ui, sans-serif" }}>{h}</th>)}</tr></thead>
              <tbody>
                {ALL_REQS.map((r) => (
                  <tr key={r.id}>
                    <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Unit {r.u}</td>
                    <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 12, fontFamily: "system-ui, sans-serif" }}>{r.svc}</td>
                    <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}`, fontSize: 11, fontFamily: "system-ui, sans-serif" }}>{r.date}</td>
                    <td style={{ padding: "10px 13px", borderBottom: `1px solid ${C.bdr}` }}><Bdg status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function VendorPortal({ onLogout }: { onLogout: () => void }) {
  const jobs = ALL_REQS.filter((r) => r.vendor === "v3");
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.cream }}>
      <div style={{ width: 200, background: C.wh, borderRight: `1.5px solid ${C.bdr}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 14px", borderBottom: `1px solid ${C.bdr}` }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, letterSpacing: "0.1em", color: C.ink }}>ellie<span style={{ color: C.pink }}>.</span></div>
          <div style={{ marginTop: 5, display: "inline-block", background: C.pinkL, color: C.pink, fontSize: 10, padding: "2px 10px", borderRadius: 20, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>Vendor</div>
        </div>
        <nav style={{ flex: 1, padding: "12px 8px" }}>
          {[{ ic: "🌿", l: "My Jobs" }, { ic: "✓", l: "History" }].map((n) => (
            <button key={n.l} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px", borderRadius: 8, fontSize: 13, color: n.l === "My Jobs" ? C.pink : C.inkM, border: "none", background: n.l === "My Jobs" ? C.pinkL : "transparent", width: "100%", textAlign: "left", cursor: "pointer", marginBottom: 2, fontFamily: "system-ui, sans-serif", fontWeight: n.l === "My Jobs" ? 500 : 400 }}>
              <span>{n.ic}</span>{n.l}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Av name="Chef Marco" size={28} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.ink, fontFamily: "system-ui, sans-serif" }}>Chef Marco</div>
              <div style={{ fontSize: 10, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>Culinary Partner</div>
            </div>
            <button onClick={onLogout} style={{ marginLeft: "auto", background: "none", border: "none", color: C.inkL, cursor: "pointer", fontSize: 14 }}>⏏</button>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: C.wh, borderBottom: `1.5px solid ${C.bdr}`, padding: "15px 24px" }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 300, color: C.ink }}>My Jobs</div>
          <div style={{ fontSize: 11, color: C.inkL, fontFamily: "system-ui, sans-serif" }}>{jobs.length} assigned</div>
        </div>
        <div style={{ padding: "18px 24px" }}>
          {jobs.map((r) => (
            <div key={r.id} style={{ background: C.wh, border: `1.5px solid ${C.bdr}`, borderRadius: 12, padding: "15px 17px", marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 300, color: C.ink }}>{r.svc}</div>
                <Bdg status={r.status} />
              </div>
              <div style={{ display: "flex", gap: 18, marginBottom: 10 }}>
                {[["Date", r.date], ["Time", r.time], ["Guests", String(r.guests)]].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.09em", color: C.inkL, marginBottom: 2, fontWeight: 500, fontFamily: "system-ui, sans-serif" }}>{l}</div>
                    <div style={{ fontSize: 13, fontFamily: "system-ui, sans-serif" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: C.sand, borderRadius: 8, padding: "9px 12px", fontSize: 12, marginBottom: 12, fontFamily: "system-ui, sans-serif" }}>{r.notes}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ background: "transparent", color: C.inkM, border: `1.5px solid ${C.bdr2}`, borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Accept</button>
                <button style={{ background: "none", border: "none", color: C.inkL, padding: "7px 8px", borderRadius: 6, fontSize: 12, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Message Ellie</button>
                <button style={{ marginLeft: "auto", background: C.pink, color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "system-ui, sans-serif" }}>Mark Complete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("landing");
  const [role, setRole] = useState<string | null>(null);
  if (view === "landing") return <Landing onEnter={() => { setRole("resident"); setView("portal"); }} onStaff={() => setView("staff")} />;
  if (view === "staff") return <StaffGate onLogin={(r) => { setRole(r); setView("portal"); }} onBack={() => setView("landing")} />;
  if (view === "portal") {
    if (role === "resident") return <ResidentPortal onLogout={() => { setView("landing"); setRole(null); }} />;
    if (role === "admin") return <AdminPortal onLogout={() => { setView("staff"); setRole(null); }} />;
    if (role === "manager") return <ManagerPortal onLogout={() => { setView("staff"); setRole(null); }} />;
    if (role === "vendor") return <VendorPortal onLogout={() => { setView("staff"); setRole(null); }} />;
  }
  return null;
}
