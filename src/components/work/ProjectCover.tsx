import type { CSSProperties, ReactNode } from "react";
import { PROJECTS, type Project } from "@/data/content";

/**
 * Portfolio covers. A concept project gets a drawn cover of the thing it
 * describes (an app, a dashboard, an assistant, an identity) in its own
 * colours; a real product with a `photo` shows that image instead. Everything is sized in container units (cqw), so a cover renders
 * crisply at any size, from a card to a full-width case study hero.
 */

const u = (n: number) => `${n}cqw`;

type Brand = Project["brand"];

/* ------------------------------ primitives ------------------------------ */

function Browser({
  brand,
  url,
  style,
  children,
}: {
  brand: Brand;
  url: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        background: brand.surface,
        borderRadius: u(1.4),
        overflow: "hidden",
        boxShadow: `0 ${u(1.6)} ${u(4)} rgba(10,20,48,0.22)`,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: u(0.6),
          height: u(3.4),
          padding: `0 ${u(1.4)}`,
          background: "rgba(10,20,48,0.05)",
          borderBottom: "1px solid rgba(10,20,48,0.08)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: u(0.8), height: u(0.8), borderRadius: 99, background: "rgba(10,20,48,0.18)" }} />
        ))}
        <span
          style={{
            marginLeft: u(1.4),
            flex: "0 1 40%",
            height: u(1.7),
            borderRadius: 99,
            background: "rgba(10,20,48,0.06)",
            fontSize: u(1),
            lineHeight: u(1.7),
            padding: `0 ${u(1)}`,
            color: "rgba(10,20,48,0.55)",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          {url}
        </span>
      </div>
      <div style={{ position: "relative", height: `calc(100% - ${u(3.4)})` }}>{children}</div>
    </div>
  );
}

function Phone({ style, screen, children }: { style?: CSSProperties; screen: string; children: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        width: u(23),
        aspectRatio: "9 / 19",
        background: "#0b0d12",
        borderRadius: u(3.4),
        padding: u(0.9),
        boxShadow: `0 ${u(2)} ${u(5)} rgba(10,20,48,0.3)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          height: "100%",
          borderRadius: u(2.6),
          overflow: "hidden",
          background: screen,
          padding: `${u(4.2)} ${u(1.8)} ${u(1.8)}`,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: u(1),
            left: "50%",
            transform: "translateX(-50%)",
            width: u(6.5),
            height: u(1.7),
            borderRadius: 99,
            background: "#0b0d12",
          }}
        />
        {children}
      </div>
    </div>
  );
}

function Bar({ w, h = 0.9, c, o = 1, style }: { w: string | number; h?: number; c: string; o?: number; style?: CSSProperties }) {
  return (
    <span
      style={{
        display: "block",
        width: typeof w === "number" ? u(w) : w,
        height: u(h),
        borderRadius: 99,
        background: c,
        opacity: o,
        ...style,
      }}
    />
  );
}

function T({
  s,
  w = 500,
  c,
  children,
  style,
}: {
  s: number;
  w?: number;
  c?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <span style={{ display: "block", fontSize: u(s), fontWeight: w, color: c, lineHeight: 1.25, ...style }}>{children}</span>
  );
}

/* -------------------------------- covers -------------------------------- */

function HarborCover({ b }: { b: Brand }) {
  return (
    <>
      <Browser brand={b} url="harborrealty.com/listings" style={{ left: u(6), top: u(8), width: u(60), height: u(48) }}>
        <div style={{ padding: u(2) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <T s={1.6} w={700} c={b.primary}>Harbor Realty</T>
            <Bar w={10} h={1.6} c={b.primary} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: u(1.4), marginTop: u(2) }}>
            {["14 Bay St", "8 Pier Ln", "22 Cove Rd", "5 Dune Ave"].map((a, i) => (
              <div key={a} style={{ borderRadius: u(1), overflow: "hidden", background: "#fff" }}>
                <div style={{ height: u(8), background: i % 2 ? b.accent : b.primary, opacity: i % 2 ? 0.55 : 0.85, position: "relative" }}>
                  <svg viewBox="0 0 40 20" style={{ position: "absolute", bottom: 0, left: "20%", width: "60%" }}>
                    <path d="M4 20V10L20 2l16 8v10z" fill="rgba(255,255,255,0.35)" />
                  </svg>
                </div>
                <div style={{ padding: u(0.9) }}>
                  <T s={1.15} w={650} c="#1d2433">{["$685,000", "$540,000", "$910,000", "$472,000"][i]}</T>
                  <T s={0.95} c="#6b7385">{a}</T>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Browser>
      <div
        style={{
          position: "absolute",
          right: u(6),
          top: u(5),
          width: u(33),
          background: "#fff",
          borderRadius: u(1.8),
          overflow: "hidden",
          boxShadow: `0 ${u(2)} ${u(5)} rgba(10,20,48,0.28)`,
        }}
      >
        <div style={{ background: b.primary, padding: `${u(1.4)} ${u(1.8)}`, display: "flex", alignItems: "center", gap: u(0.9) }}>
          <span style={{ width: u(1), height: u(1), borderRadius: 99, background: "#6ee7a8" }} />
          <T s={1.25} w={650} c="#fff">Harbor assistant</T>
        </div>
        <div style={{ padding: u(1.6), display: "flex", flexDirection: "column", gap: u(1) }}>
          {[
            ["me", "Is 14 Bay St still available?"],
            ["ai", "Yes. 3 beds, $685k. Viewings are open Saturday, 10 to 2. Want me to book one?"],
            ["me", "Saturday at 11, please"],
            ["ai", "Booked. Maria, our Bayside agent, will meet you there."],
          ].map(([who, text], i) => (
            <span
              key={i}
              style={{
                alignSelf: who === "me" ? "flex-end" : "flex-start",
                maxWidth: "82%",
                padding: `${u(0.8)} ${u(1.1)}`,
                borderRadius: u(1.2),
                fontSize: u(1.05),
                lineHeight: 1.35,
                background: who === "me" ? b.primary : b.surface,
                color: who === "me" ? "#fff" : "#1d2433",
              }}
            >
              {text}
            </span>
          ))}
          <span
            style={{
              marginTop: u(0.4),
              alignSelf: "flex-start",
              fontSize: u(0.95),
              fontWeight: 600,
              padding: `${u(0.5)} ${u(1)}`,
              borderRadius: 99,
              background: b.accent,
              color: "#1d2433",
            }}
          >
            Lead score 92, routed to Maria
          </span>
        </div>
      </div>
    </>
  );
}

function VertexCover({ b }: { b: Brand }) {
  const rows = [
    ["Checkout API returning 500s", "P1 outage", "#e5484d", "Paged on-call"],
    ["How do I reset my password?", "Account", b.primary, "Resolved by AI"],
    ["Can I switch to annual billing?", "Billing", b.primary, "Resolved by AI"],
    ["Webhook retries seem doubled", "Integrations", "#d9a321", "Draft ready"],
    ["Add a teammate to my board", "How-to", b.primary, "Resolved by AI"],
  ] as const;
  return (
    <Browser brand={b} url="support.vertex.app/inbox" style={{ left: u(7), top: u(6), width: u(86), height: u(52) }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", height: "100%" }}>
        <div style={{ padding: u(2), borderRight: "1px solid rgba(10,20,48,0.08)" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <T s={1.6} w={700} c="#141a2e">Inbox</T>
            <T s={1.05} w={600} c={b.primary}>68% auto-resolved this week</T>
          </div>
          <div style={{ marginTop: u(1.4), display: "flex", flexDirection: "column", gap: u(0.7) }}>
            {rows.map(([title, tag, color, status], i) => (
              <div
                key={title}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  alignItems: "center",
                  gap: u(1),
                  padding: `${u(0.9)} ${u(1.1)}`,
                  borderRadius: u(0.9),
                  background: i === 3 ? "#fff" : "transparent",
                  border: i === 3 ? `1px solid ${b.primary}` : "1px solid transparent",
                }}
              >
                <span>
                  <T s={1.1} w={600} c="#141a2e">{title}</T>
                  <span style={{ display: "inline-block", marginTop: u(0.3), fontSize: u(0.85), fontWeight: 600, color, }}>
                    {tag}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: u(0.85),
                    fontWeight: 600,
                    padding: `${u(0.35)} ${u(0.8)}`,
                    borderRadius: 99,
                    background: status === "Resolved by AI" ? "#dff7e8" : status === "Draft ready" ? "#fff3d1" : "#ffe1e1",
                    color: "#141a2e",
                    whiteSpace: "nowrap",
                  }}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: u(2), background: "#fff" }}>
          <T s={1} w={600} c={b.primary}>Suggested reply</T>
          <T s={1.25} w={650} c="#141a2e" style={{ marginTop: u(0.6) }}>Webhook retries seem doubled</T>
          <div style={{ marginTop: u(1.4), display: "flex", flexDirection: "column", gap: u(0.7) }}>
            {[92, 100, 84, 96, 60].map((w, i) => (
              <Bar key={i} w={`${w}%`} h={0.8} c="#141a2e" o={0.12} />
            ))}
          </div>
          <div style={{ marginTop: u(1.6), display: "flex", gap: u(0.8) }}>
            <span style={{ fontSize: u(0.95), fontWeight: 600, color: "#fff", background: b.primary, padding: `${u(0.6)} ${u(1.2)}`, borderRadius: 99 }}>
              Send
            </span>
            <span style={{ fontSize: u(0.95), fontWeight: 600, color: b.primary, padding: `${u(0.6)} ${u(1.2)}`, borderRadius: 99, border: `1px solid ${b.primary}` }}>
              Edit
            </span>
          </div>
          <T s={0.9} c="#6b7385" style={{ marginTop: u(1.6) }}>Context attached: plan, last 3 tickets, API logs</T>
        </div>
      </div>
    </Browser>
  );
}

function BloomCover({ b }: { b: Brand }) {
  const actual = "0,34 10,30 20,32 30,24 40,26 50,18";
  const forecast = "50,18 60,14 70,17 80,10 90,12 100,6";
  return (
    <Browser brand={b} url="ops.bloomretail.com/forecast" style={{ left: u(7), top: u(6), width: u(86), height: u(52) }}>
      <div style={{ display: "grid", gridTemplateColumns: u(16) + " 1fr", height: "100%" }}>
        <div style={{ background: b.primary, padding: u(1.8), display: "flex", flexDirection: "column", gap: u(1) }}>
          <T s={1.4} w={700} c="#fff">Bloom</T>
          {["All stores", "Downtown", "Riverside", "Northgate", "Harbor"].map((s, i) => (
            <T key={s} s={1} w={i === 1 ? 650 : 450} c={i === 1 ? "#fff" : "rgba(255,255,255,0.65)"}>
              {s}
            </T>
          ))}
        </div>
        <div style={{ padding: u(2) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <T s={1.5} w={700} c="#1d2a22">Demand forecast, Downtown</T>
            <T s={1} w={600} c={b.primary}>Overstock down 31%</T>
          </div>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ width: "100%", height: u(16), marginTop: u(1.2) }}>
            {[10, 20, 30].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(0,0,0,0.07)" strokeWidth="0.3" />
            ))}
            <polygon points={`50,40 ${forecast} 100,40`} fill={b.accent} opacity="0.25" />
            <polyline points={actual} fill="none" stroke={b.primary} strokeWidth="1.2" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2.5 }} />
            <polyline points={forecast} fill="none" stroke={b.primary} strokeDasharray="2 1.5" strokeWidth="1.2" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2.5 }} />
          </svg>
          <div style={{ marginTop: u(1.4), display: "flex", flexDirection: "column", gap: u(0.6) }}>
            {[
              ["Oat milk 1L", "240 units", "Auto-ordered"],
              ["Sourdough loaf", "120 units", "Auto-ordered"],
              ["Cold brew 6-pack", "80 units", "Awaiting approval"],
            ].map(([sku, qty, status]) => (
              <div key={sku} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", alignItems: "center", padding: `${u(0.6)} 0`, borderTop: "1px solid rgba(0,0,0,0.07)" }}>
                <T s={1.05} w={600} c="#1d2a22">{sku}</T>
                <T s={1} c="#5f6b63">{qty}</T>
                <span style={{ justifySelf: "start", fontSize: u(0.85), fontWeight: 600, padding: `${u(0.3)} ${u(0.8)}`, borderRadius: 99, background: status === "Auto-ordered" ? b.accent : "#eee", color: "#1d2a22" }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  );
}

function TableTapCover({ b }: { b: Brand }) {
  return (
    <>
      <Phone screen={b.surface} style={{ left: u(22), top: u(5), transform: "rotate(-4deg)" }}>
        <T s={1} w={600} c={b.primary}>Tonight</T>
        <T s={1.9} w={700} c="#2a1418" style={{ marginTop: u(0.4) }}>Osteria Lume</T>
        <div style={{ marginTop: u(1.4), height: u(9), borderRadius: u(1.2), background: b.primary, opacity: 0.9 }} />
        <T s={1} w={600} c="#2a1418" style={{ marginTop: u(1.4) }}>Party of 2</T>
        <div style={{ display: "flex", flexWrap: "wrap", gap: u(0.6), marginTop: u(0.8) }}>
          {["19:00", "19:30", "20:00", "20:30"].map((t) => (
            <span
              key={t}
              style={{
                fontSize: u(1),
                fontWeight: 600,
                padding: `${u(0.6)} ${u(1)}`,
                borderRadius: 99,
                background: t === "19:30" ? b.primary : "#fff",
                color: t === "19:30" ? "#fff" : "#2a1418",
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <span style={{ position: "absolute", left: u(1.8), right: u(1.8), bottom: u(2), textAlign: "center", fontSize: u(1.2), fontWeight: 650, padding: `${u(1)} 0`, borderRadius: 99, background: b.accent, color: "#2a1418" }}>
          Book table
        </span>
      </Phone>
      <Phone screen={b.primary} style={{ left: u(52), top: u(9), transform: "rotate(5deg)" }}>
        <T s={1} w={600} c="rgba(255,255,255,0.7)">Osteria Lume</T>
        <T s={2} w={700} c="#fff" style={{ marginTop: u(0.4) }}>Table 12 is ready</T>
        <div style={{ margin: `${u(2.4)} auto 0`, width: u(11), aspectRatio: "1", display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: u(0.5), padding: u(1), background: "#fff", borderRadius: u(1) }}>
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} style={{ background: [0, 1, 3, 5, 7, 9, 12, 14, 16, 19, 20, 22, 24].includes(i) ? "#2a1418" : "transparent", borderRadius: u(0.2) }} />
          ))}
        </div>
        <T s={1.15} w={600} c="#fff" style={{ marginTop: u(2.2), textAlign: "center" }}>You are checked in</T>
        <T s={0.95} c="rgba(255,255,255,0.7)" style={{ marginTop: u(0.4), textAlign: "center" }}>Your server is on the way</T>
      </Phone>
    </>
  );
}

function PulseFitCover({ b }: { b: Brand }) {
  const ring = 2 * Math.PI * 16;
  return (
    <>
      <Phone screen={b.surface} style={{ left: u(22), top: u(4), transform: "rotate(-4deg)" }}>
        <T s={1} w={600} c="rgba(255,255,255,0.6)">Good morning, Sam</T>
        <svg viewBox="0 0 40 40" style={{ display: "block", width: u(12), margin: `${u(1.6)} auto 0` }}>
          <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
          <circle cx="20" cy="20" r="16" fill="none" stroke={b.primary} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${ring * 0.72} ${ring}`} transform="rotate(-90 20 20)" />
          <text x="20" y="23" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">21</text>
        </svg>
        <T s={1.05} w={600} c="#fff" style={{ textAlign: "center", marginTop: u(0.6) }}>day streak</T>
        <div style={{ marginTop: u(2), display: "flex", flexDirection: "column", gap: u(0.7) }}>
          {[["Mobility warm-up", "8 min"], ["Lower body strength", "32 min"], ["Cool down", "6 min"]].map(([n, t], i) => (
            <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: `${u(0.8)} ${u(1)}`, borderRadius: u(0.9), background: i === 1 ? b.primary : "rgba(255,255,255,0.07)" }}>
              <T s={0.95} w={600} c={i === 1 ? "#1a1a1d" : "#fff"}>{n}</T>
              <T s={0.95} c={i === 1 ? "#1a1a1d" : "rgba(255,255,255,0.6)"}>{t}</T>
            </div>
          ))}
        </div>
      </Phone>
      <Phone screen="#fff" style={{ left: u(52), top: u(9), transform: "rotate(5deg)" }}>
        <T s={1} w={600} c={b.primary}>Live challenge</T>
        <T s={1.8} w={700} c="#1a1a1d" style={{ marginTop: u(0.4) }}>10k steps by Friday</T>
        <div style={{ marginTop: u(1.8), display: "flex", flexDirection: "column", gap: u(1) }}>
          {[["Ava", 92], ["You", 86], ["Marco", 71], ["Jules", 64]].map(([n, p], i) => (
            <div key={n as string}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <T s={1} w={i === 1 ? 700 : 500} c="#1a1a1d">{`${i + 1}. ${n}`}</T>
                <T s={1} c="#6b6b74">{`${p}%`}</T>
              </div>
              <Bar w={`${p}%`} h={0.8} c={i === 1 ? b.primary : "#1a1a1d"} o={i === 1 ? 1 : 0.15} style={{ marginTop: u(0.4) }} />
            </div>
          ))}
        </div>
      </Phone>
    </>
  );
}

function SwiftBiteCover({ b }: { b: Brand }) {
  return (
    <>
      <Phone screen="#fff" style={{ left: u(22), top: u(5), transform: "rotate(-4deg)" }}>
        <div style={{ position: "absolute", inset: 0, background: "#f3f1ec" }}>
          <svg viewBox="0 0 100 120" style={{ position: "absolute", inset: 0, width: "100%", height: "70%" }} preserveAspectRatio="none">
            {[20, 45, 70, 95].map((x) => (
              <line key={x} x1={x} x2={x} y1="0" y2="120" stroke="#e3dfd6" strokeWidth="3" />
            ))}
            {[25, 55, 85].map((y) => (
              <line key={y} y1={y} y2={y} x1="0" x2="100" stroke="#e3dfd6" strokeWidth="3" />
            ))}
            <polyline points="20,105 20,55 70,55 70,25" fill="none" stroke={b.primary} strokeWidth="3" strokeLinecap="round" />
            <circle cx="20" cy="80" r="5" fill={b.primary} />
            <circle cx="70" cy="25" r="5" fill="#1d1d1f" />
          </svg>
        </div>
        <div style={{ position: "absolute", left: u(1.2), right: u(1.2), bottom: u(1.2), background: "#fff", borderRadius: u(1.4), padding: u(1.4), boxShadow: `0 ${u(0.5)} ${u(1.5)} rgba(0,0,0,0.12)` }}>
          <T s={1.7} w={700} c="#1d1d1f">Arriving in 12 min</T>
          <T s={0.95} c="#6b6b74" style={{ marginTop: u(0.3) }}>Dani is 1.4 km away</T>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: u(0.5), marginTop: u(1.2) }}>
            {[1, 1, 1, 0].map((on, i) => (
              <Bar key={i} w="100%" h={0.7} c={on ? b.primary : "#e6e3dd"} />
            ))}
          </div>
        </div>
      </Phone>
      <Phone screen={b.surface} style={{ left: u(52), top: u(9), transform: "rotate(5deg)" }}>
        <T s={1.8} w={700} c="#1d1d1f">Lunch near you</T>
        <div style={{ marginTop: u(1.4), display: "flex", flexDirection: "column", gap: u(0.9) }}>
          {[["Smash burger", "$11.50"], ["Poke bowl", "$13.90"], ["Margherita", "$12.00"]].map(([n, p], i) => (
            <div key={n} style={{ display: "flex", gap: u(1), alignItems: "center", background: "#fff", borderRadius: u(1), padding: u(0.8) }}>
              <span style={{ width: u(4.2), height: u(4.2), borderRadius: u(0.8), background: [b.primary, b.accent, "#7fb069"][i], flexShrink: 0 }} />
              <span style={{ flex: 1 }}>
                <T s={1.05} w={650} c="#1d1d1f">{n}</T>
                <T s={0.95} c="#6b6b74">{p}</T>
              </span>
              <span style={{ width: u(2.2), height: u(2.2), borderRadius: 99, background: b.primary, color: "#fff", fontSize: u(1.4), lineHeight: u(2.1), textAlign: "center", fontWeight: 600 }}>+</span>
            </div>
          ))}
        </div>
        <span style={{ position: "absolute", left: u(1.8), right: u(1.8), bottom: u(2), textAlign: "center", fontSize: u(1.15), fontWeight: 650, padding: `${u(1)} 0`, borderRadius: 99, background: "#1d1d1f", color: "#fff" }}>
          View cart, 2 items
        </span>
      </Phone>
    </>
  );
}

function IronPulseCover({ b }: { b: Brand }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const blocks: [number, number, number, string][] = [
    [0, 0, 2, "HIIT"], [1, 1, 2, "Spin"], [2, 0, 1, "Yoga"], [3, 2, 2, "Strength"], [4, 1, 1, "Boxing"],
    [0, 3, 1, "Pilates"], [2, 2, 2, "Spin"], [4, 3, 1, "HIIT"], [1, 4, 1, "Yoga"], [3, 0, 1, "Mobility"],
  ];
  return (
    <Browser brand={b} url="app.ironpulse.fit/schedule" style={{ left: u(7), top: u(6), width: u(86), height: u(52) }}>
      <div style={{ display: "grid", gridTemplateColumns: u(15) + " 1fr", height: "100%" }}>
        <div style={{ background: b.primary, padding: u(1.8), display: "flex", flexDirection: "column", gap: u(1.1) }}>
          <T s={1.4} w={700} c="#fff">IronPulse</T>
          {["Schedule", "Members", "Trainers", "Payments", "Reports"].map((s, i) => (
            <T key={s} s={1} w={i === 0 ? 650 : 450} c={i === 0 ? b.accent : "rgba(255,255,255,0.65)"}>
              {s}
            </T>
          ))}
        </div>
        <div style={{ padding: u(2) }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: u(1) }}>
            {[["Bookings today", "184"], ["Active members", "2,310"], ["No-shows", "4%"]].map(([l, v]) => (
              <div key={l} style={{ background: "#fff", borderRadius: u(0.9), padding: u(1.1) }}>
                <T s={0.9} c="#6b7385">{l}</T>
                <T s={1.8} w={700} c="#16191e">{v}</T>
              </div>
            ))}
          </div>
          <div style={{ marginTop: u(1.4), display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: u(0.6) }}>
            {days.map((d) => (
              <T key={d} s={0.9} w={600} c="#6b7385">{d}</T>
            ))}
          </div>
          <div style={{ position: "relative", marginTop: u(0.6), height: u(19), display: "grid", gridTemplateColumns: "repeat(5,1fr)", gridTemplateRows: "repeat(5,1fr)", gap: u(0.6) }}>
            {blocks.map(([col, row, span, name], i) => (
              <span
                key={i}
                style={{
                  gridColumn: col + 1,
                  gridRow: `${row + 1} / span ${span}`,
                  borderRadius: u(0.7),
                  padding: u(0.6),
                  fontSize: u(0.85),
                  fontWeight: 650,
                  background: i % 3 === 0 ? b.accent : i % 3 === 1 ? "#fff" : b.primary,
                  color: i % 3 === 2 ? "#fff" : "#16191e",
                }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  );
}

function PulseboardCover({ b }: { b: Brand }) {
  const bars = [40, 55, 48, 70, 62, 80, 74, 92, 85, 96, 88, 100];
  return (
    <Browser brand={b} url="pulseboard.io/overview" style={{ left: u(7), top: u(6), width: u(86), height: u(52) }}>
      <div style={{ padding: u(2.2) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <T s={1.6} w={700} c="#0f172a">Store overview</T>
          <span style={{ fontSize: u(0.95), fontWeight: 600, padding: `${u(0.4)} ${u(1)}`, borderRadius: 99, background: "#fff", border: "1px solid rgba(15,23,42,0.1)", color: "#0f172a" }}>
            Last 30 days
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: u(1.2), marginTop: u(1.6) }}>
          {[["Revenue", "$48.2k", "+12%"], ["Orders", "1,284", "+8%"], ["Conversion", "3.4%", "+0.6"], ["Avg. order", "$37.5", "+4%"]].map(([l, v, d]) => (
            <div key={l} style={{ background: "#fff", borderRadius: u(1), padding: u(1.2), border: "1px solid rgba(15,23,42,0.06)" }}>
              <T s={0.9} c="#64748b">{l}</T>
              <T s={1.9} w={700} c="#0f172a">{v}</T>
              <T s={0.9} w={600} c={b.accent}>{d}</T>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: u(1.2), marginTop: u(1.4) }}>
          <div style={{ background: "#fff", borderRadius: u(1), padding: u(1.2), border: "1px solid rgba(15,23,42,0.06)" }}>
            <T s={1} w={600} c="#0f172a">Revenue</T>
            <svg viewBox="0 0 100 34" preserveAspectRatio="none" style={{ width: "100%", height: u(12), marginTop: u(0.6) }}>
              <defs>
                <linearGradient id="pb-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor={b.primary} stopOpacity="0.3" />
                  <stop offset="1" stopColor={b.primary} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 28 L10 24 L20 26 L30 18 L40 20 L50 13 L60 16 L70 9 L80 11 L90 5 L100 7 L100 34 L0 34 Z" fill="url(#pb-fill)" />
              <path d="M0 28 L10 24 L20 26 L30 18 L40 20 L50 13 L60 16 L70 9 L80 11 L90 5 L100 7" fill="none" stroke={b.primary} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2.5 }} />
            </svg>
          </div>
          <div style={{ background: "#fff", borderRadius: u(1), padding: u(1.2), border: "1px solid rgba(15,23,42,0.06)" }}>
            <T s={1} w={600} c="#0f172a">Orders by hour</T>
            <div style={{ display: "flex", alignItems: "flex-end", gap: u(0.4), height: u(12), marginTop: u(0.6) }}>
              {bars.map((h, i) => (
                <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: u(0.3), background: i === bars.length - 1 ? b.accent : b.primary, opacity: i === bars.length - 1 ? 1 : 0.75 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function AtelierCover({ b }: { b: Brand }) {
  return (
    <>
      <div style={{ position: "absolute", left: u(6), top: u(7), width: u(54), height: u(48), background: b.surface, borderRadius: u(1), padding: u(3), boxShadow: `0 ${u(1.6)} ${u(4)} rgba(0,0,0,0.18)` }}>
        <T s={0.95} w={600} c={b.accent} style={{ letterSpacing: "0.12em" }}>IDENTITY GUIDELINES</T>
        <div style={{ marginTop: u(3), display: "flex", alignItems: "center", gap: u(1.6) }}>
          <svg viewBox="0 0 40 40" style={{ width: u(7) }}>
            <path d="M6 34 L20 6 L34 34" fill="none" stroke={b.primary} strokeWidth="3.5" />
            <line x1="12" y1="24" x2="28" y2="24" stroke={b.accent} strokeWidth="3.5" />
          </svg>
          <span style={{ fontSize: u(3.6), fontWeight: 300, letterSpacing: "0.18em", color: b.primary, lineHeight: 1 }}>
            ATELIER
            <br />
            NORTH
          </span>
        </div>
        <div style={{ position: "absolute", left: u(3), right: u(3), bottom: u(3), display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: u(1) }}>
          {[[b.primary, "Basalt"], [b.accent, "Rust"], ["#bdb6aa", "Limestone"], ["#ffffff", "Paper"]].map(([c, n]) => (
            <div key={n}>
              <span style={{ display: "block", height: u(6), borderRadius: u(0.6), background: c, border: "1px solid rgba(0,0,0,0.08)" }} />
              <T s={0.95} w={600} c={b.primary} style={{ marginTop: u(0.5) }}>{n}</T>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: u(7), top: u(9), width: u(28), height: u(18), background: b.primary, borderRadius: u(0.8), padding: u(2), transform: "rotate(-6deg)", boxShadow: `0 ${u(1.6)} ${u(4)} rgba(0,0,0,0.25)` }}>
        <svg viewBox="0 0 40 40" style={{ width: u(3.6) }}>
          <path d="M6 34 L20 6 L34 34" fill="none" stroke="#fff" strokeWidth="3.5" />
          <line x1="12" y1="24" x2="28" y2="24" stroke={b.accent} strokeWidth="3.5" />
        </svg>
        <T s={1.1} w={600} c="#fff" style={{ position: "absolute", left: u(2), bottom: u(2.4), letterSpacing: "0.08em" }}>Ines Halvorsen</T>
        <T s={0.85} c="rgba(255,255,255,0.65)" style={{ position: "absolute", left: u(2), bottom: u(1.2) }}>Principal architect</T>
      </div>
      <div style={{ position: "absolute", right: u(7), top: u(32), width: u(28), height: u(22), background: "#fff", borderRadius: u(0.8), padding: u(2), transform: "rotate(3deg)", boxShadow: `0 ${u(1.6)} ${u(4)} rgba(0,0,0,0.18)` }}>
        <span style={{ display: "block", fontSize: u(6), fontWeight: 300, color: b.primary, lineHeight: 1 }}>Aa</span>
        <T s={0.95} c="#6b6b6b" style={{ marginTop: u(1) }}>Light 300 for display,</T>
        <T s={0.95} c="#6b6b6b">Regular 400 for text.</T>
        <Bar w={10} h={0.5} c={b.accent} style={{ marginTop: u(1.2) }} />
      </div>
    </>
  );
}

function CornerstoneCover({ b }: { b: Brand }) {
  return (
    <div style={{ position: "absolute", left: u(9), top: u(5), width: u(82), height: u(54), background: "#fff", borderRadius: u(1.6), overflow: "hidden", boxShadow: `0 ${u(1.6)} ${u(4)} rgba(10,20,48,0.2)` }}>
      <div style={{ padding: `${u(1.6)} ${u(2)}`, borderBottom: "1px solid #eef0f3" }}>
        <div style={{ display: "flex", alignItems: "center", gap: u(1), padding: `${u(0.9)} ${u(1.4)}`, borderRadius: 99, border: "1px solid #dfe3e8", width: "60%" }}>
          <svg viewBox="0 0 20 20" style={{ width: u(1.4) }}>
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="#7a8494" strokeWidth="2" />
            <line x1="13" y1="13" x2="18" y2="18" stroke="#7a8494" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <T s={1.15} c="#1f2633">dentist near me</T>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", height: `calc(100% - ${u(6.3)})` }}>
        <div style={{ padding: u(1.6), display: "flex", flexDirection: "column", gap: u(1) }}>
          {[
            ["Cornerstone Dental", "4.9", "312", "Open now, 0.6 mi", true],
            ["Brightview Dental Care", "4.4", "88", "Opens 9 AM, 1.8 mi", false],
            ["Main St Family Dentistry", "4.2", "51", "Open now, 2.3 mi", false],
          ].map(([n, r, c, meta, top]) => (
            <div key={n as string} style={{ padding: u(1.1), borderRadius: u(1), border: top ? `1.5px solid ${b.primary}` : "1px solid #eef0f3", background: top ? b.surface : "#fff" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: u(0.6) }}>
                <T s={1.15} w={650} c={top ? b.primary : "#1f2633"}>{n}</T>
                {top && <span style={{ fontSize: u(0.8), fontWeight: 700, padding: `${u(0.2)} ${u(0.7)}`, borderRadius: 99, background: b.primary, color: "#fff" }}>#1</span>}
              </div>
              <T s={0.95} c="#5b6576" style={{ marginTop: u(0.3) }}>
                <span style={{ color: "#e0a100" }}>{"★★★★★".slice(0, Math.round(Number(r)))}</span> {r} ({c} reviews)
              </T>
              <T s={0.9} c={top ? "#137a4b" : "#5b6576"}>{meta}</T>
            </div>
          ))}
        </div>
        <div style={{ position: "relative", background: "#e9efe9" }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <path d="M0 62 Q30 55 50 66 T100 58" fill="none" stroke="#fff" strokeWidth="5" />
            <path d="M38 0 Q42 40 34 100" fill="none" stroke="#fff" strokeWidth="4" />
            <path d="M70 0 L76 100" fill="none" stroke="#fff" strokeWidth="3" />
            <rect x="52" y="12" width="14" height="18" fill="#d5e3d3" />
            <rect x="8" y="74" width="20" height="14" fill="#d5e3d3" />
          </svg>
          {[[44, 40, true], [78, 24, false], [20, 66, false]].map(([x, y, top], i) => (
            <span key={i} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-100%)" }}>
              <svg viewBox="0 0 24 32" style={{ width: top ? u(3.6) : u(2.4), display: "block" }}>
                <path d="M12 31C12 31 2 18 2 11a10 10 0 0 1 20 0c0 7-10 20-10 20z" fill={top ? b.primary : "#9aa5b4"} />
                <circle cx="12" cy="11" r="4" fill="#fff" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const COVERS: Record<string, (props: { b: Brand }) => ReactNode> = {
  "harbor-realty": HarborCover,
  "vertex-support": VertexCover,
  "bloom-retail": BloomCover,
  tabletap: TableTapCover,
  pulsefit: PulseFitCover,
  swiftbite: SwiftBiteCover,
  "ironpulse-fitness": IronPulseCover,
  pulseboard: PulseboardCover,
  "atelier-north": AtelierCover,
  "cornerstone-dental": CornerstoneCover,
};

/** A portfolio cover. Fills its parent; give the parent an aspect ratio. */
export default function ProjectCover({ slug, label }: { slug: string; label?: string }) {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return null;
  const Cover = COVERS[slug];
  return (
    <div
      role="img"
      aria-label={label ?? `${project.client}: ${project.title}, ${project.coverAlt}`}
      style={{ containerType: "inline-size", background: project.brand.bg, fontFamily: "var(--font-sans)" }}
      className="absolute inset-0 overflow-hidden"
    >
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "50%", height: u(62.5), transform: "translateY(-50%)" }}>
        {Cover ? <Cover b={project.brand} /> : null}
      </div>
      {!Cover && project.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.photo} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
      )}
    </div>
  );
}
