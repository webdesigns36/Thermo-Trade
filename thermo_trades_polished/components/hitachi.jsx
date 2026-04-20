/* global React, I, ProductIllus, ProductCard, fmtMoney, BrandMark, HITACHI_SERIES, PRODUCTS, Footer */

const HitachiPage = ({ nav, onAdd }) => {
  const hitachiProducts = PRODUCTS.filter(p => p.brand === "Hitachi");
  return (
    <div className="screen active" data-screen-label="Hitachi">
      {/* Hero */}
      <div style={{
        padding: "72px 28px 56px",
        background: `
          radial-gradient(ellipse 70% 80% at 20% 50%, rgba(227, 58, 58, .10), transparent 60%),
          radial-gradient(ellipse 60% 60% at 85% 0%, rgba(255,106,36,.08), transparent 70%),
          linear-gradient(135deg, #15080a 0%, var(--ink-2) 40%, var(--ink) 100%)
        `,
        borderBottom: "1px solid rgba(227,58,58,.2)",
        position: "relative", overflow: "hidden",
      }}>
        <div className="wrap flex ai-c gap48" style={{ position: "relative", zIndex: 1, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 320 }}>
            <div className="flex ai-c gap8 mb16">
              <span className="badge" style={{ background: "rgba(227,58,58,.15)", color: "#ff7a7a", border: "1px solid rgba(227,58,58,.35)" }}>
                <span className="dot" style={{ background: "#e33a3a", boxShadow: "0 0 8px #e33a3a" }}/>
                AUTHORISED DISTRIBUTOR · VIC
              </span>
            </div>
            <h1 className="t-hero" style={{ maxWidth: 580, color: "var(--dark-fg)" }}>
              The full <span style={{ color: "#e33a3a" }}>Hitachi</span> range,<br/>on the shelf.
            </h1>
            <p className="mt16" style={{ fontSize: 17, maxWidth: 520, lineHeight: 1.5, color: "var(--dark-dim)" }}>
              From the 2.5 kW entry wall-split to 16 kW ducted plenum systems. Trade pricing,
              factory warranty, and parts back-up for every model we sell.
            </p>
            <div className="flex gap10 mt24">
              <button className="btn btn-heat btn-lg" onClick={() => nav("browse", { cat: "ac" })}>Shop all units <I name="arrow_right" size={16}/></button>
              <button className="btn btn-lg" style={{background:"rgba(255,255,255,.08)", color:"var(--dark-fg)", border:"1px solid var(--dark-line)"}}>
                <I name="download" size={14}/>Price list PDF
              </button>
            </div>
          </div>
          <div style={{ width: 380, flexShrink: 0 }}>
            <div style={{
              aspectRatio: "1", borderRadius: 14, border: "1px solid rgba(255,255,255,.08)",
              background: "linear-gradient(155deg, #1f1215, #0f1829)",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
            }}>
              <ProductIllus kind="split_indoor"/>
              <div style={{ position: "absolute", top: 16, left: 16, fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: "#e33a3a", letterSpacing: ".2em" }}>
                HITACHI · RAK-SERIES
              </div>
              <div style={{ position: "absolute", bottom: 16, right: 16, fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "var(--fg-mute)", letterSpacing: ".1em" }}>
                2024 MODEL YEAR
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Series grid */}
      <div className="section wrap">
        <div className="section-header">
          <div>
            <div className="eyebrow mb8" style={{color:"#ff7a7a"}}>Model Lineup</div>
            <div className="section-title">Four series, every application covered</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }}>
          {HITACHI_SERIES.map(s => (
            <div key={s.id} className="series-card" style={{display:"flex", flexDirection:"column"}}>
              <div className="series-img">
                <ProductIllus kind={s.illus}/>
              </div>
              <div style={{ padding: 20, display:"flex", flexDirection:"column", gap: 10, flex: 1 }}>
                <div className="flex ai-c jc-b">
                  <span className="badge" style={{ background: "rgba(227,58,58,.15)", color: "#ff7a7a", border: "1px solid rgba(227,58,58,.3)" }}>
                    {s.tag}
                  </span>
                  <span className="heat" style={{fontSize: 12}}>{s.rating}</span>
                </div>
                <div>
                  <div className="t-h3">{s.name}</div>
                  <div className="t-sm mute mt4">{s.sub}</div>
                </div>
                <div style={{ borderTop: "1px dashed var(--line-2)", paddingTop: 10, marginTop: 4 }}>
                  <div className="t-xs label mb8">Capacity</div>
                  <div className="num" style={{ fontSize: 14, fontWeight: 600 }}>{s.capacity}</div>
                </div>
                <ul className="t-xs dim" style={{ paddingLeft: 14, lineHeight: 1.7 }}>
                  {s.notes.map(n => <li key={n}>{n}</li>)}
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--line)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                  <div>
                    <div className="t-xs mute">From</div>
                    <div className="num" style={{ fontSize: 19, fontWeight: 700 }}>${s.from.toLocaleString("en-AU")}</div>
                  </div>
                  <button className="btn btn-dark btn-sm" onClick={() => nav("browse", { cat: "ac" })}>
                    View <I name="arrow_right" size={12}/>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Capacity selector table */}
      <div className="section wrap" style={{ paddingTop: 0 }}>
        <div className="info-card" style={{padding: 0}}>
          <div style={{ padding: 20, borderBottom: "1px solid var(--line)" }}>
            <div className="t-h3">Capacity → Room size guide</div>
            <div className="t-sm mute mt4">Rough sizing — a proper heat-load calc should always supersede this.</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)" }}>
            {[
              { kw: "2.5", room: "Bedroom", size: "≤ 20 m²", price: "$849" },
              { kw: "3.5", room: "Living", size: "20–30 m²", price: "$1,089" },
              { kw: "5.0", room: "Open plan", size: "30–45 m²", price: "$1,549" },
              { kw: "7.1", room: "Large living", size: "45–65 m²", price: "$1,850" },
              { kw: "9.0+", room: "Whole-home ducted", size: "Multi-zone", price: "From $4,850" },
            ].map((r,i) => (
              <div key={i} style={{ padding: 20, borderRight: i<4 ? "1px solid var(--line)":"none", cursor:"pointer" }}
                onClick={() => nav("browse", { cat: "ac" })}>
                <div className="num" style={{fontSize:32, fontWeight:700}}>{r.kw}<span className="mute" style={{fontSize:14, marginLeft:4, fontWeight:400}}>kW</span></div>
                <div style={{fontSize:13, fontWeight:600, marginTop:4}}>{r.room}</div>
                <div className="t-xs mute mt4">{r.size}</div>
                <div className="num heat mt12" style={{fontWeight:700, fontSize:14}}>{r.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hitachi products list */}
      <div className="section wrap" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div className="section-title" style={{fontSize:22}}>In-stock Hitachi units</div>
          <div className="btn-text" style={{fontWeight:600, cursor:"pointer"}} onClick={() => nav("browse", { cat: "ac" })}>
            View all units <I name="arrow_right" size={12}/>
          </div>
        </div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16}}>
          {hitachiProducts.slice(0,4).map(p => (
            <ProductCard key={p.id} p={p} onOpen={(id)=>nav("pdp",{id})} onAdd={onAdd}/>
          ))}
        </div>
      </div>

      {/* Warranty / trust band */}
      <div style={{
        padding: "48px 28px", borderTop: "1px solid var(--dark-line)", borderBottom: "1px solid var(--dark-line)",
        background: "var(--dark)"
      }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}>
          {[
            { i:"award", t:"5-year Warranty", s:"Factory-backed, parts + labour on residential units" },
            { i:"shield", t:"Parts Back-Up", s:"Genuine spares for every series, stocked on-site" },
            { i:"tool", t:"Technical Support", s:"Direct line to our Hitachi-trained service desk" },
            { i:"truck", t:"Direct-to-Site Freight", s:"Dispatched statewide — same day if by 2pm" },
          ].map(x => (
            <div key={x.t} className="flex ai-s gap14">
              <div style={{ width: 42, height: 42, borderRadius: 10, background:"rgba(227,58,58,.14)", color:"#ff7a7a", display:"grid", placeItems:"center", flexShrink:0 }}>
                <I name={x.i} size={20}/>
              </div>
              <div>
                <div style={{fontSize:15, fontWeight:600, color:"var(--dark-fg)"}}>{x.t}</div>
                <div className="t-sm mt4" style={{color:"var(--dark-dim)"}}>{x.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

window.HitachiPage = HitachiPage;
