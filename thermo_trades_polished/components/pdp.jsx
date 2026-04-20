/* global React, I, ProductIllus, ProductCard, QtySmall, StockBadge, BrandMark, fmtMoney, PRODUCTS, findProduct, productsByCat, Footer */

const { useState: useStatePDP } = React;

const PDP = ({ nav, onAdd, productId }) => {
  const p = findProduct(productId) || PRODUCTS[0];
  const [activeTab, setActiveTab] = useStatePDP("specs");
  const [qty, setQty] = useStatePDP(1);
  const [thumbIdx, setThumbIdx] = useStatePDP(0);
  const related = productsByCat(p.cat).filter(x => x.id !== p.id).slice(0, 4);

  return (
    <div className="screen active" data-screen-label="PDP">
      <div className="crumbs">
        <a onClick={()=>nav("home")}>home</a>
        <span className="sep">/</span>
        <a onClick={()=>nav("browse")}>catalog</a>
        <span className="sep">/</span>
        <a onClick={()=>nav("browse",{cat:p.cat})}>{p.cat}</a>
        <span className="sep">/</span>
        <span className="current">{p.sku.toLowerCase()}</span>
      </div>

      <div className="pdp-layout">
        {/* Gallery */}
        <div>
          <div className="pdp-gallery-main">
            <ProductIllus kind={p.illus}/>
            <div style={{position:"absolute", top:16, left:16, display:"flex", gap:8, flexWrap:"wrap"}}>
              {p.rrp && <span className="badge badge-heat"><I name="flame" size={10}/>Save {Math.round((1-p.price/p.rrp)*100)}%</span>}
              {p.tags?.includes("popular") && <span className="badge badge-cool"><I name="star" size={10}/>Popular</span>}
            </div>
            <div style={{position:"absolute", bottom:16, left:16, display:"flex", gap:8}}>
              <span className="badge badge-ghost"><I name="zap" size={10}/>Same-day dispatch</span>
              <span className="badge badge-ghost">Ships from Dandenong South</span>
            </div>
          </div>
          <div className="pdp-thumbs">
            {[0,1,2,3].map(i => (
              <div key={i} className={`pdp-thumb ${thumbIdx===i?"active":""}`} onClick={()=>setThumbIdx(i)}>
                <ProductIllus kind={p.illus}/>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="pdp-tags">
            <span className="badge badge-cool"><BrandMark brand={p.brand} size={11}/></span>
            <StockBadge stock={p.stock}/>
            <span className="badge badge-ghost mono">SKU {p.sku}</span>
          </div>
          <h1 className="pdp-title">{p.name}</h1>
          <p className="dim mt12" style={{fontSize:14, lineHeight:1.55}}>{p.desc}</p>

          <div className="price-block">
            <div className="eyebrow mb8" style={{color:"var(--fg-mute)"}}>Trade price · ex GST</div>
            <div className="flex ai-e gap12">
              <div className="price-big" style={{color: p.rrp ? "var(--heat)" : "var(--fg)"}}>{fmtMoney(p.price)}</div>
              {p.rrp && <div className="price-rrp" style={{fontSize:14}}>RRP {fmtMoney(p.rrp)}</div>}
              <span className="t-sm mute">per {p.unit}</span>
            </div>
            <div className="t-xs mute mt8">
              Account holders see tier pricing at checkout. <span className="btn-text" style={{fontSize:12}}>Sign in</span>
            </div>
          </div>

          {/* Qty + CTA */}
          <div className="flex ai-c gap16 mb16">
            <div className="label" style={{width:32}}>Qty</div>
            <div className="qty" style={{ height: 48 }}>
              <button className="qty-btn" style={{width:42, height:48}} onClick={()=>setQty(Math.max(1, qty-1))}><I name="minus" size={14}/></button>
              <input className="qty-val" style={{width:52, height:48, fontSize:15}} value={qty} onChange={e=>setQty(Math.max(1, parseInt(e.target.value||"1",10)))}/>
              <button className="qty-btn" style={{width:42, height:48}} onClick={()=>setQty(qty+1)}><I name="plus" size={14}/></button>
            </div>
            <div className="t-sm">
              <span className="mute">Line total · </span>
              <span className="num" style={{fontWeight:700, color:"var(--ok)"}}>{fmtMoney(p.price*qty)}</span>
            </div>
          </div>
          <div className="flex gap10">
            <button className="btn btn-heat btn-lg" style={{flex:1}} onClick={()=>onAdd(p.id, qty)}>
              <I name="cart" size={16}/> Add to Cart
            </button>
            <button className="btn btn-dark btn-lg" onClick={()=>nav("cart")}>
              <I name="note" size={16}/> Add to Quote
            </button>
          </div>

          {/* Fulfilment box */}
          <div className="info-card mt24" style={{padding:0}}>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr"}}>
              <div style={{padding:16, borderRight:"1px solid var(--line)", textAlign:"center"}}>
                <I name="truck" size={20} color="var(--heat)"/>
                <div style={{fontSize:13, fontWeight:600, marginTop:6}}>Same-day</div>
                <div className="t-xs mute mt4">Order by 2pm</div>
              </div>
              <div style={{padding:16, borderRight:"1px solid var(--line)", textAlign:"center"}}>
                <I name="box" size={20} color="var(--heat)"/>
                <div style={{fontSize:13, fontWeight:600, marginTop:6}}>Free freight</div>
                <div className="t-xs mute mt4">Orders &gt; $500</div>
              </div>
              <div style={{padding:16, textAlign:"center"}}>
                <I name="warehouse" size={20} color="var(--heat)"/>
                <div style={{fontSize:13, fontWeight:600, marginTop:6}}>Click & collect</div>
                <div className="t-xs mute mt4">Dandenong South</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="wrap" style={{ padding: "16px 28px 48px" }}>
        <div className="pdp-tab-bar">
          {[
            { id: "specs", label: "Specifications" },
            { id: "data", label: "Datasheet" },
            { id: "compat", label: "Compatibility" },
            { id: "reviews", label: "Reviews (42)" },
          ].map(t => (
            <div key={t.id} className={`pdp-tab ${activeTab===t.id?"active":""}`} onClick={()=>setActiveTab(t.id)}>
              {t.label}
            </div>
          ))}
        </div>

        {activeTab === "specs" && (
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:40}}>
            <table className="spec-table">
              <tbody>
                {Object.entries(p.specs || {}).map(([k,v]) => (
                  <tr key={k}><td>{k}</td><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
            <div>
              <h3 className="t-h3 mb12">What's in the box</h3>
              <ul className="dim" style={{fontSize:14, lineHeight:1.8, paddingLeft:18}}>
                <li>1 × {p.name}</li>
                <li>Installation & safety documentation</li>
                <li>Warranty registration card</li>
                <li>{p.cat === "ac" ? "3m copper pipe kit, remote, mounting bracket" : "Compliance tags"}</li>
              </ul>
              <h3 className="t-h3 mb12 mt24">Compliance</h3>
              <div className="flex gap8" style={{flexWrap:"wrap"}}>
                <span className="badge badge-ok"><I name="shield" size={10}/>AS/NZS certified</span>
                <span className="badge badge-ok"><I name="award" size={10}/>GEMS registered</span>
                <span className="badge badge-ghost">RCM mark</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "data" && (
          <div className="info-card">
            <div className="flex ai-c jc-b">
              <div>
                <div className="t-h3">Technical Datasheet</div>
                <div className="t-sm mute mt4">PDF · 2.4 MB · Rev 2024.08</div>
              </div>
              <button className="btn btn-dark"><I name="download" size={14}/>Download</button>
            </div>
          </div>
        )}

        {activeTab === "compat" && (
          <div className="dim" style={{fontSize:14, lineHeight:1.7}}>
            Paired with our standard installation kit, this product is compatible with every major residential HVAC install spec in VIC, NSW, QLD. Contact our trade desk for commercial compatibility questions.
          </div>
        )}

        {activeTab === "reviews" && (
          <div style={{display:"grid", gridTemplateColumns:"1fr 2fr", gap:32}}>
            <div>
              <div className="num" style={{fontSize:44, fontWeight:700}}>4.8</div>
              <div className="heat">★★★★★</div>
              <div className="t-sm mute mt8">42 verified trade reviews</div>
            </div>
            <div className="col gap16">
              {[
                { n: "Brett — ARC installer, Melbourne", s: 5, txt: "Installed 30+ of these this year. Quiet, dead-reliable, good margins at our trade tier." },
                { n: "Priya — Hydro & HVAC, Geelong", s: 5, txt: "Pair coil quality is as good as it gets. Insulation doesn't split on the bender." },
                { n: "Dean — Refrig mechanic", s: 4, txt: "Good unit for the price. Would love a 10yr warranty option." },
              ].map((r,i)=>(
                <div key={i} className="info-card">
                  <div className="flex ai-c jc-b mb8">
                    <div style={{fontWeight:600, fontSize:14}}>{r.n}</div>
                    <div className="heat" style={{fontSize:13}}>{"★".repeat(r.s)}{"☆".repeat(5-r.s)}</div>
                  </div>
                  <p className="t-sm dim">{r.txt}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related */}
      <div className="section wrap" style={{paddingTop:0}}>
        <div className="section-header">
          <div className="section-title" style={{fontSize:22}}>You might also need</div>
        </div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16}}>
          {related.map(r => (
            <ProductCard key={r.id} p={r} onOpen={(id)=>nav("pdp",{id})} onAdd={onAdd}/>
          ))}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

window.PDP = PDP;
