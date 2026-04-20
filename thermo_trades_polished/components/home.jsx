/* global React, I, ProductIllus, LogoMark, fmtMoney, StockBadge, BrandMark, ProductCard, CATEGORIES, BRANDS, PRODUCTS, POPULAR, HITACHI_SERIES, findProduct, productsByCat */

const { useState: useStateHome, useEffect: useEffectHome } = React;

const Home = ({ nav, onAdd }) => {
  return (
    <div className="screen active" data-screen-label="Home">
      {/* HERO */}
      <div className="hero">
        <div className="hero-grid-bg"/>
        <div className="wrap" style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 820 }}>
          <div className="flex ai-c jc-c gap8" style={{ marginBottom: 20 }}>
            <span className="badge badge-heat">
              <span className="dot dot-ok" style={{ background: "var(--heat)", boxShadow: "0 0 8px var(--heat)" }}/>
              AUTHORISED HITACHI DISTRIBUTOR
            </span>
            <span className="badge badge-cool"><I name="warehouse" size={10}/>DANDENONG SOUTH · VIC</span>
          </div>
          <h1 className="t-hero">
            Every HVAC part,<br/>
            <span style={{ color: "var(--heat)" }}>on the shelf.</span>
          </h1>
          <p className="dim" style={{ fontSize: 18, maxWidth: 640, margin: "20px auto 36px", lineHeight: 1.55 }}>
            Units, copper, duct, fittings, strut, refrigerant — 2,000+ lines from the brands
            you trust, at trade pricing, ready to dispatch same-day.
          </p>

          {/* Big search */}
          <div className="big-search">
            <span className="search-icon"><I name="search" size={18}/></span>
            <input
              placeholder="Search 2,000+ products — SKU, name, brand…"
              onKeyDown={e => e.key === "Enter" && nav("browse")}
            />
            <button className="search-btn" onClick={() => nav("browse")}>
              Search
              <I name="arrow_right" size={16}/>
            </button>
          </div>

          {/* Chips */}
          <div className="flex ai-c jc-c gap8 mt20" style={{ flexWrap: "wrap" }}>
            {[
              "Hitachi 2.5kW Splits", "Flexi Duct 150mm", "Pair Coil 1/4 × 3/8",
              "Beam Clamps M12", "Drain PPVC", "Return Air Grilles"
            ].map(q => (
              <div key={q} className="chip" onClick={() => nav("browse")}>{q}</div>
            ))}
          </div>

          {/* Quick stats */}
          <div className="flex ai-c jc-c gap32 mt32" style={{ flexWrap: "wrap" }}>
            <StatTile n="2,000+" label="SKUs in stock"/>
            <StatTile n="8" label="partner brands"/>
            <StatTile n="2pm" label="same-day cut-off"/>
            <StatTile n="4.9★" label="trade reviews"/>
          </div>
        </div>
      </div>

      {/* DEAL STRIP */}
      <div className="deal-strip">
        <span className="live-dot"/>
        <span className="eyebrow">This Week</span>
        <span style={{fontSize: 14, color: "var(--dark-dim)"}}>
          <strong style={{ color: "var(--dark-fg)" }}>Nitto 200mm R2.0 duct</strong> —
          save <span className="heat" style={{fontWeight:700}}>21%</span>, now $62.40 +GST.
          Free freight on orders over $500. Same-day dispatch before 2pm.
        </span>
        <span className="grow"/>
        <span className="btn-text" style={{ fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => nav("browse")}>
          View all deals <I name="arrow_right" size={12}/>
        </span>
      </div>

      {/* CATEGORY GRID */}
      <div className="section wrap">
        <div className="section-header">
          <div>
            <div className="eyebrow mb8">Shop by Category</div>
            <div className="section-title">Everything you need to finish the job</div>
          </div>
          <div className="btn-text" onClick={() => nav("browse")} style={{cursor:"pointer", fontWeight:600}}>
            View all products <I name="arrow_right" size={12}/>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {CATEGORIES.map(c => (
            <div key={c.id} className="cat-tile" onClick={() => nav("browse", { cat: c.id })}>
              <div className="flex jc-b ai-s">
                <div className="cat-tile-icon"><I name={c.icon} size={22} color="var(--heat)"/></div>
                <span className="num mute" style={{ fontSize: 12 }}>{c.count}</span>
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 2 }}>{c.name}</div>
                <div className="t-xs mute">{c.desc}</div>
              </div>
              <div className="flex ai-c gap4 mute" style={{ fontSize: 12, marginTop: 4 }}>
                Browse <I name="arrow_right" size={12}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* USP strip */}
      <div className="usp-strip">
        <div className="usp-item">
          <I name="dollar"/>
          <div>
            <div className="usp-title">Trade Pricing</div>
            <div className="usp-sub">Volume tiers for account holders</div>
          </div>
        </div>
        <div className="usp-item">
          <I name="truck"/>
          <div>
            <div className="usp-title">Same-Day Dispatch</div>
            <div className="usp-sub">Order by 2pm — out the door</div>
          </div>
        </div>
        <div className="usp-item">
          <I name="box"/>
          <div>
            <div className="usp-title">One-Stop Shop</div>
            <div className="usp-sub">Units to the last bolt</div>
          </div>
        </div>
        <div className="usp-item">
          <I name="pin"/>
          <div>
            <div className="usp-title">Click & Collect</div>
            <div className="usp-sub">Dandenong South trade counter</div>
          </div>
        </div>
      </div>

      {/* HITACHI FEATURED */}
      <div className="section wrap">
        <div className="section-header">
          <div>
            <div className="eyebrow mb8">Featured Brand</div>
            <div className="section-title">Hitachi — the full range</div>
            <div className="section-sub">We're an authorised distributor. Trade pricing locked in, factory warranty on every unit.</div>
          </div>
          <button className="btn btn-dark" onClick={() => nav("hitachi")}>
            Explore Hitachi <I name="arrow_right" size={14}/>
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {HITACHI_SERIES.map(s => (
            <div key={s.id} className="series-card" onClick={() => nav("hitachi")}>
              <div className="series-img">
                <ProductIllus kind={s.illus}/>
              </div>
              <div style={{ padding: 18 }}>
                <div className="flex ai-c jc-b mb8">
                  <span className="badge badge-heat">{s.tag}</span>
                  <span className="mute" style={{fontSize:12}}>{s.rating}</span>
                </div>
                <div className="t-h3" style={{ fontSize: 18 }}>{s.name}</div>
                <div className="t-sm mute mt4">{s.sub}</div>
                <div className="mt12 flex ai-c jc-b">
                  <span className="mute t-xs">From</span>
                  <span className="num" style={{ fontSize: 17, fontWeight: 700 }}>
                    ${s.from.toLocaleString("en-AU")}
                    <span className="t-xs mute" style={{ fontWeight: 400 }}> +GST</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POPULAR PRODUCTS */}
      <div className="section wrap">
        <div className="section-header">
          <div>
            <div className="eyebrow mb8">Moving Fast</div>
            <div className="section-title">Popular with tradies this week</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => nav("browse")}>All products <I name="arrow_right" size={12}/></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {POPULAR.slice(0,4).map(p => (
            <ProductCard key={p.id} p={p} onOpen={(id) => nav("pdp", { id })} onAdd={onAdd}/>
          ))}
        </div>
      </div>

      {/* TWO-UP: Trade account CTA + Brand strip */}
      <div className="section wrap" style={{ paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          {/* Trade account */}
          <div style={{
            padding: 36, borderRadius: 14,
            border: "1px solid var(--dark-line)",
            background: `
              radial-gradient(ellipse 60% 100% at 90% 50%, rgba(255,106,36,.22), transparent 70%),
              var(--dark)
            `,
            position: "relative", overflow: "hidden",
            color: "var(--dark-fg)",
          }}>
            <div className="eyebrow mb12">For the Trade</div>
            <div className="t-display" style={{ fontSize: 36, lineHeight: 1.05, maxWidth: 420, color: "var(--dark-fg)" }}>
              Get 30-day terms &<br/>trade pricing tier 2+
            </div>
            <p className="mt12" style={{ maxWidth: 440, color: "var(--dark-dim)", lineHeight: 1.55 }}>
              If you're an ARC-licensed installer or registered plumber, apply for a trade account.
              Approved accounts unlock tiered discounts, 30-day terms, and priority dispatch.
            </p>
            <div className="flex gap10 mt24">
              <button className="btn btn-heat btn-lg" onClick={() => nav("trade")}>
                Apply in 3 minutes <I name="arrow_right" size={16}/>
              </button>
              <button className="btn btn-lg" onClick={() => nav("contact")} style={{background:"rgba(255,255,255,.08)", color:"var(--dark-fg)", border:"1px solid var(--dark-line)"}}>
                Talk to sales
              </button>
            </div>
            {/* decorative svg */}
            <svg width="220" height="220" viewBox="0 0 220 220"
              style={{ position:"absolute", right: -40, bottom: -60, opacity:.25 }}>
              <circle cx="110" cy="110" r="90" fill="none" stroke="var(--heat)" strokeWidth="1"/>
              <circle cx="110" cy="110" r="60" fill="none" stroke="var(--heat)" strokeWidth="1"/>
              <circle cx="110" cy="110" r="30" fill="var(--heat)" opacity=".3"/>
              <circle cx="110" cy="110" r="8" fill="var(--heat)"/>
            </svg>
          </div>
          {/* Trade counter card */}
          <div style={{
            padding: 32, borderRadius: 14,
            border: "1px solid var(--line)",
            background: "var(--surface)",
          }}>
            <div className="eyebrow mb12">Trade Counter</div>
            <div className="t-h2" style={{ lineHeight: 1.1 }}>Grab & go from Dandenong South</div>
            <div className="mt20 flex col gap12">
              <div className="flex ai-s gap12">
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--heat-soft)", color: "var(--heat)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <I name="clock" size={18}/>
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Open Mon–Fri · 7am–5pm</div>
                  <div className="t-sm mute">Closed public holidays</div>
                </div>
              </div>
              <div className="flex ai-s gap12">
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--heat-soft)", color: "var(--heat)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <I name="pin" size={18}/>
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>31 / 191–195 Greens Rd</div>
                  <div className="t-sm mute">Dandenong South VIC 3175</div>
                </div>
              </div>
              <div className="flex ai-s gap12">
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--heat-soft)", color: "var(--heat)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <I name="truck" size={18}/>
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Free loading at the dock</div>
                  <div className="t-sm mute">Trade vehicles only, bays 3 & 4</div>
                </div>
              </div>
            </div>
            <button className="btn btn-dark mt20" onClick={() => nav("contact")}>
              Get directions <I name="arrow_right" size={14}/>
            </button>
          </div>
        </div>
      </div>

      {/* BRAND STRIP */}
      <div className="brand-strip">
        <div className="label">Partner Brands</div>
        <div className="brand-row">
          {BRANDS.map(b => (
            <div key={b.id} className="brand-mark" style={{ fontSize: b.featured ? 19 : 15 }}>
              <BrandMark brand={b.name} size={b.featured ? 19 : 15}/>
            </div>
          ))}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

const StatTile = ({ n, label }) => (
  <div style={{ textAlign: "center" }}>
    <div className="num" style={{ fontSize: 28, fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em" }}>{n}</div>
    <div className="t-xs mute" style={{ marginTop: 2 }}>{label}</div>
  </div>
);

window.Home = Home;
