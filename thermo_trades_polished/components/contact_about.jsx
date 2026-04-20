/* global React, I, Footer */

const { useState: useStateContact } = React;

const Contact = ({ nav }) => {
  const [form, setForm] = useStateContact({ name:"", email:"", phone:"", topic:"sales", msg:"" });
  const [sent, setSent] = useStateContact(false);
  const up = (k,v) => setForm({...form,[k]:v});

  return (
    <div className="screen active" data-screen-label="Contact">
      <div className="crumbs">
        <a onClick={()=>nav("home")}>home</a>
        <span className="sep">/</span>
        <span className="current">contact</span>
      </div>

      <div style={{ padding: "40px 28px 28px" }}>
        <div className="wrap">
          <div className="eyebrow mb8">Contact</div>
          <h1 className="t-h1">Get in touch</h1>
          <p className="dim mt8" style={{maxWidth: 560}}>
            Trade desk, tech support, or general enquiries — pick the channel that suits.
            Real humans, quick replies.
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 0, borderTop:"1px solid var(--line)" }}>
        {/* Left: map + info */}
        <div style={{ borderRight: "1px solid var(--line)", display: "flex", flexDirection: "column" }}>
          {/* Map */}
          <div className="map-stage">
            {/* grid backdrop */}
            <div style={{
              position:"absolute", inset:0,
              backgroundImage:`
                linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}/>
            {/* fake roads */}
            <svg width="100%" height="100%" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style={{ position:"absolute", inset:0 }}>
              <defs>
                <pattern id="dotpat" patternUnits="userSpaceOnUse" width="20" height="20">
                  <circle cx="10" cy="10" r="0.5" fill="rgba(255,255,255,.1)"/>
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#dotpat)"/>
              {/* road network */}
              <path d="M0 180 L800 240" stroke="#223048" strokeWidth="14"/>
              <path d="M0 182 L800 242" stroke="#2c3c5a" strokeWidth="1" strokeDasharray="8 8"/>
              <path d="M220 0 L260 500" stroke="#223048" strokeWidth="10"/>
              <path d="M600 0 L580 500" stroke="#1c2840" strokeWidth="6"/>
              <path d="M0 370 L800 360" stroke="#1c2840" strokeWidth="6"/>
              {/* blocks */}
              {Array.from({length:10}).map((_,i)=>(
                <rect key={i} x={50 + (i%5)*150} y={i<5?70:380} width="80" height="50" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.05)"/>
              ))}
              {/* pin */}
              <g transform="translate(400 220)">
                <circle r="32" fill="var(--heat)" opacity=".12"/>
                <circle r="20" fill="var(--heat)" opacity=".25"/>
                <circle r="10" fill="var(--heat)"/>
                <circle r="4" fill="#fff"/>
              </g>
            </svg>
            {/* pin label */}
            <div style={{
              position:"absolute", top: "50%", left: "50%",
              transform: "translate(-50%, -100%) translateY(-24px)",
              background:"var(--surface)", border:"1px solid var(--line-2)", borderRadius:"var(--r-md)",
              padding: "10px 14px", display: "flex", alignItems:"center", gap:10,
              boxShadow:"var(--shadow-md)", whiteSpace:"nowrap",
            }}>
              <div style={{ width:28, height:28, borderRadius:6, background:"var(--heat-soft)", color:"var(--heat)", display:"grid", placeItems:"center" }}>
                <I name="pin" size={14}/>
              </div>
              <div>
                <div style={{fontSize:13, fontWeight:600}}>Thermo Trade — Warehouse</div>
                <div className="t-xs mute">31 / 191–195 Greens Rd, Dandenong South</div>
              </div>
            </div>
            {/* map controls */}
            <div style={{ position: "absolute", bottom: 16, left: 16, display: "flex", gap: 8 }}>
              <button className="btn btn-dark btn-sm"><I name="pin" size={12}/>Directions</button>
              <button className="btn btn-dark btn-sm">Open in Maps</button>
            </div>
          </div>

          {/* Contact cards */}
          <div style={{ padding: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <InfoBlock icon="phone" label="Trade Desk" prim="(03) 9008 4540" sub="Mon–Fri · 7am–5pm AEST"/>
            <InfoBlock icon="mail"  label="Sales"      prim="sales@thermotrade.com.au" sub="Replies within 4 business hours"/>
            <InfoBlock icon="tool"  label="Tech Support" prim="(03) 9008 4541" sub="Install & warranty questions"/>
            <InfoBlock icon="pin"   label="Trade Counter" prim="31 / 191–195 Greens Rd" sub="Dandenong South VIC 3175"/>
          </div>
        </div>

        {/* Right: form */}
        <div style={{ padding: 40, background: "var(--surface)" }}>
          {!sent ? (
            <>
              <h2 className="t-h2 mb8">Send us a message</h2>
              <p className="t-sm dim mb20">We'll reply within 4 business hours.</p>

              <label className="field-label">Topic</label>
              <div className="flex gap8 mb16" style={{flexWrap:"wrap"}}>
                {[
                  {id:"sales", l:"Sales enquiry"},
                  {id:"quote", l:"Request quote"},
                  {id:"tech", l:"Tech support"},
                  {id:"warranty", l:"Warranty"},
                  {id:"other", l:"Other"},
                ].map(t => (
                  <div key={t.id} className={`chip ${form.topic===t.id?"active":""}`} onClick={()=>up("topic", t.id)}>
                    {t.l}
                  </div>
                ))}
              </div>

              <div className="split-2 mb16">
                <div><label className="field-label">Full name *</label><input className="input" value={form.name} onChange={e=>up("name",e.target.value)}/></div>
                <div><label className="field-label">Company</label><input className="input" placeholder="Optional"/></div>
              </div>
              <div className="split-2 mb16">
                <div><label className="field-label">Email *</label><input className="input" type="email" value={form.email} onChange={e=>up("email",e.target.value)}/></div>
                <div><label className="field-label">Phone</label><input className="input mono" value={form.phone} onChange={e=>up("phone",e.target.value)}/></div>
              </div>
              <label className="field-label">Message *</label>
              <textarea className="input" rows={5} value={form.msg} onChange={e=>up("msg",e.target.value)} placeholder="How can we help?"/>

              <label className="flex gap10 ai-s mt16 mb16" style={{cursor:"pointer"}}>
                <input type="checkbox" style={{marginTop:3, accentColor:"var(--heat)"}}/>
                <span className="t-sm dim">Keep me in the loop on trade deals & product drops (optional)</span>
              </label>

              <button className="btn btn-heat btn-lg" style={{width:"100%"}} onClick={()=>setSent(true)}>
                Send message <I name="arrow_right" size={16}/>
              </button>
              <div className="t-xs mute mt12 center-text">
                Typical reply within 4 business hours · Urgent? Call <strong style={{color:"var(--fg-strong)"}}>(03) 9008 4540</strong>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ width: 64, height: 64, margin: "0 auto", background: "var(--ok)", borderRadius: "50%", display:"grid", placeItems:"center", color:"#fff" }}>
                <I name="check" size={30}/>
              </div>
              <h2 className="t-h2 mt20">Message sent</h2>
              <p className="dim mt8">Thanks {form.name || "there"} — we'll get back to you at {form.email || "your inbox"} soon.</p>
              <button className="btn btn-dark mt20" onClick={()=>{setSent(false); setForm({name:"",email:"",phone:"",topic:"sales",msg:""});}}>Send another</button>
            </div>
          )}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

const InfoBlock = ({ icon, label, prim, sub }) => (
  <div className="info-card">
    <div className="flex ai-c gap10 mb8">
      <div style={{ width:28, height:28, borderRadius:6, background:"var(--heat-soft)", color:"var(--heat)", display:"grid", placeItems:"center" }}>
        <I name={icon} size={14}/>
      </div>
      <div className="label">{label}</div>
    </div>
    <div style={{fontSize:15, fontWeight:600}}>{prim}</div>
    <div className="t-xs mute mt4">{sub}</div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// About
// ═══════════════════════════════════════════════════════════════════
const About = ({ nav }) => (
  <div className="screen active" data-screen-label="About">
    <div className="about-hero">
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <div className="eyebrow mb12">About Thermo Trade</div>
          <h1 className="t-hero" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
            Built by tradies,<br/>
            <span style={{color:"var(--heat)"}}>for tradies.</span>
          </h1>
          <p className="dim mt20" style={{ fontSize: 16, maxWidth: 520, lineHeight: 1.55 }}>
            We opened Thermo Trade in 2019 with one idea — stop HVAC installers driving to three
            different suppliers to finish a job. Today we stock 2,000+ lines under one roof in
            Dandenong South, and dispatch to every state before sundown.
          </p>
          <div className="flex gap10 mt24">
            <button className="btn btn-heat btn-lg" onClick={()=>nav("trade")}>Open a trade account</button>
            <button className="btn btn-ghost btn-lg" onClick={()=>nav("contact")}>Talk to us</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <StatBig n="2019" label="Established" sub="Melbourne, VIC"/>
          <StatBig n="2,000+" label="SKUs in stock"/>
          <StatBig n="1,400+" label="Trade accounts"/>
          <StatBig n="4.9★" label="Trade reviews"/>
        </div>
      </div>
    </div>

    {/* Warehouse visual */}
    <div className="section wrap">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 40, alignItems: "center" }}>
        <div>
          <div className="eyebrow mb8">Our Warehouse</div>
          <h2 className="t-h1">14,000 m² of stock<br/>you can actually get today.</h2>
          <p className="dim mt16" style={{ lineHeight: 1.55 }}>
            Unlike catalogue-only suppliers, everything on our site is physically sitting in
            the Dandenong South warehouse. Walk in, drive in, click and collect, or have it dispatched
            on our own trucks for VIC metro.
          </p>
          <div className="mt24 flex gap32" style={{flexWrap:"wrap"}}>
            {[
              { n: "14,000", u:"m²", l: "Warehouse floor" },
              { n: "4", u:"", l: "Loading docks" },
              { n: "2", u:"hr", l: "Dispatch SLA" },
            ].map(s => (
              <div key={s.l}>
                <div className="num" style={{fontSize:30, fontWeight:700, letterSpacing:"-0.02em"}}>
                  {s.n}<span className="mute" style={{fontSize:16, fontWeight:400}}>{s.u}</span>
                </div>
                <div className="t-sm mute mt4">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Illustrated warehouse */}
        <div style={{ aspectRatio: "4/3", border:"1px solid var(--line)", borderRadius:14, background: "linear-gradient(160deg, var(--ink-2), var(--surface))", display:"grid", placeItems:"center", position: "relative", overflow:"hidden" }}>
          <svg viewBox="0 0 400 300" width="100%" height="100%">
            <defs>
              <linearGradient id="floorGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#1f2b47"/>
                <stop offset="100%" stopColor="#0a1020"/>
              </linearGradient>
            </defs>
            {/* floor */}
            <path d="M0 230 L400 230 L400 300 L0 300Z" fill="url(#floorGrad)"/>
            {/* ceiling trusses */}
            <path d="M0 40 L400 40 L380 60 L20 60 Z" fill="#0a1020" stroke="#2c3c5a" strokeWidth=".5"/>
            {Array.from({length:5}).map((_,i)=>(
              <line key={i} x1={20+i*90} y1="40" x2={20+i*90} y2="230" stroke="#1c2840" strokeWidth="2"/>
            ))}
            {/* racks (left) */}
            {Array.from({length:4}).map((_,row)=>
              Array.from({length:3}).map((_,col)=>(
                <g key={`${row}-${col}`} transform={`translate(${30+col*50} ${70+row*40})`}>
                  <rect x="0" y="0" width="45" height="35" fill="#1a2642" stroke="#2c3c5a" strokeWidth=".6"/>
                  <rect x="2" y="3" width="20" height="14" fill="#ff6a24" opacity=".3"/>
                  <rect x="24" y="3" width="19" height="14" fill="#4c8df6" opacity=".25"/>
                  <rect x="2" y="20" width="41" height="12" fill="#2c3c5a" opacity=".6"/>
                </g>
              ))
            )}
            {/* racks (right) */}
            {Array.from({length:4}).map((_,row)=>
              Array.from({length:3}).map((_,col)=>(
                <g key={`r-${row}-${col}`} transform={`translate(${220+col*50} ${70+row*40})`}>
                  <rect x="0" y="0" width="45" height="35" fill="#1a2642" stroke="#2c3c5a" strokeWidth=".6"/>
                  <rect x="3" y="4" width="39" height="6" fill="#aab5cc" opacity=".5"/>
                  <rect x="3" y="12" width="39" height="6" fill="#aab5cc" opacity=".3"/>
                  <rect x="3" y="20" width="39" height="10" fill="#2c3c5a"/>
                </g>
              ))
            )}
            {/* aisle forklift */}
            <g transform="translate(185 220)">
              <rect x="-8" y="-15" width="16" height="15" fill="#ff6a24"/>
              <rect x="-8" y="-22" width="16" height="6" fill="#e95613"/>
              <path d="M8 -10 L 22 -10 L 22 0 L 8 0" stroke="#ff6a24" strokeWidth="2" fill="none"/>
              <circle cx="-5" cy="2" r="3" fill="#1a2642"/>
              <circle cx="5" cy="2" r="3" fill="#1a2642"/>
            </g>
            {/* floor lines */}
            <line x1="0" y1="240" x2="400" y2="240" stroke="#ff6a24" strokeWidth="1" strokeDasharray="6 4" opacity=".4"/>
            <text x="200" y="265" textAnchor="middle" fill="#6c7a97" fontSize="8" fontFamily="monospace" letterSpacing="3">AISLE 04 · HVAC</text>
          </svg>
        </div>
      </div>
    </div>

    {/* Values */}
    <div style={{ background: "var(--dark)", borderTop: "1px solid var(--dark-line)", borderBottom: "1px solid var(--dark-line)" }}>
      <div className="section wrap">
        <div className="eyebrow mb8 center-text">What we're about</div>
        <h2 className="t-h1 center-text mb32" style={{color: "var(--dark-fg)"}}>The not-boring version</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { t:"In stock, not 'on order'", s:"If the site says it's available, it's on a shelf 30 metres from the loading dock. No three-week waits." },
            { t:"Fair pricing, always", s:"Your tier doesn't move because a rep is chasing a quota. Ask once, get the same answer next month." },
            { t:"Mechanics answer the phone", s:"Our trade desk is staffed by people who've done installs. They know the difference between a 25m and 30m roll." },
          ].map(v => (
            <div key={v.t} style={{ padding: 28, background: "rgba(255,255,255,.04)", border: "1px solid var(--dark-line)", borderRadius: "var(--r-md)" }}>
              <div style={{ fontSize: 40, color: "var(--heat)", fontWeight: 800, lineHeight: 1, fontFamily: '"JetBrains Mono", monospace' }}>{"·".repeat(3)}</div>
              <div className="t-h3 mt16" style={{color: "var(--dark-fg)"}}>{v.t}</div>
              <p className="t-sm mt8 mb0" style={{color: "var(--dark-dim)"}}>{v.s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Timeline */}
    <div className="section wrap">
      <div className="eyebrow mb8">The story so far</div>
      <h2 className="t-h1 mb32">Since 2019</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, position: "relative" }}>
        {[
          { y:"2019", t:"Opened our doors", s:"600 m² unit in Keysborough, 120 SKUs day-one." },
          { y:"2021", t:"Moved to Greens Rd", s:"Tripled the footprint. First in-house delivery truck." },
          { y:"2022", t:"Authorised Hitachi", s:"Became an official VIC distributor." },
          { y:"2023", t:"Trade portal launched", s:"Web orders, tiered pricing, 30-day terms online." },
          { y:"2025", t:"2,000 SKUs", s:"Full strut, duct, drain & consumables range stocked." },
        ].map((m,i) => (
          <div key={m.y} style={{ position: "relative" }}>
            {i < 4 && <div style={{ position:"absolute", top: 22, left: "calc(50% + 28px)", right: "-16px", height: 1, background: "var(--line-2)" }}/>}
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--heat-soft)", border:"1.5px solid var(--heat)", color: "var(--heat)", display:"grid", placeItems:"center", fontSize: 13, fontWeight: 700, marginBottom: 14, fontFamily:'"JetBrains Mono", monospace' }}>
              {m.y}
            </div>
            <div style={{fontSize:14, fontWeight:600, marginBottom:6}}>{m.t}</div>
            <div className="t-xs mute">{m.s}</div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div style={{
      padding: "72px 28px",
      background: `
        radial-gradient(ellipse 60% 80% at 50% 100%, rgba(228,87,46,.22), transparent 60%),
        var(--dark)
      `,
      borderTop: "1px solid var(--dark-line)",
      color: "var(--dark-fg)",
    }}>
      <div className="wrap center-text">
        <h2 className="t-display" style={{color:"var(--dark-fg)"}}>
          Ready to <span className="heat">stop chasing parts</span>?
        </h2>
        <p className="mt16" style={{ maxWidth: 520, margin: "16px auto 0", color: "var(--dark-dim)", fontSize: 15 }}>
          Open a trade account in 3 minutes. 24-hour approval. Nothing to lose.
        </p>
        <div className="flex jc-c gap10 mt24">
          <button className="btn btn-heat btn-lg" onClick={()=>nav("trade")}>Open trade account <I name="arrow_right" size={16}/></button>
          <button className="btn btn-lg" onClick={()=>nav("browse")} style={{background:"rgba(255,255,255,.08)", color:"var(--dark-fg)", border:"1px solid var(--dark-line)"}}>
            Browse catalog
          </button>
        </div>
      </div>
    </div>

    <Footer nav={nav}/>
  </div>
);

const StatBig = ({ n, label, sub }) => (
  <div style={{ padding: 24, border:"1px solid var(--line)", borderRadius: 12, background: "var(--surface)" }}>
    <div className="num" style={{fontSize:32, fontWeight:700, letterSpacing:"-0.02em"}}>{n}</div>
    <div className="t-sm dim mt4">{label}</div>
    {sub && <div className="t-xs mute mt4">{sub}</div>}
  </div>
);

Object.assign(window, { Contact, About });
