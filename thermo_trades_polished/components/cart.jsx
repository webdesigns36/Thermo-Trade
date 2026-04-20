/* global React, I, ProductIllus, QtySmall, fmtMoney, StockBadge, BrandMark, findProduct, PRODUCTS, Footer */

const { useState: useStateCart } = React;

const Cart = ({ nav, cart, updateQty, removeFromCart }) => {
  const lines = cart.map(c => ({ ...c, p: findProduct(c.id) })).filter(l => l.p);
  const subtotal = lines.reduce((s,l) => s + l.p.price * l.qty, 0);
  const freight = subtotal > 500 ? 0 : (subtotal > 0 ? 28.50 : 0);
  const gst = (subtotal + freight) * 0.10;
  const total = subtotal + freight + gst;

  const setQty = (id, q) => updateQty(id, Math.max(1, q));
  const remove = (id) => removeFromCart(id);

  const [promo, setPromo] = useStateCart("");
  const [promoApplied, setPromoApplied] = useStateCart(false);

  return (
    <div className="screen active" data-screen-label="Cart">
      <div className="crumbs">
        <a onClick={()=>nav("home")}>home</a>
        <span className="sep">/</span>
        <span className="current">cart · quote</span>
      </div>

      {/* Account banner */}
      <div className="cart-account-banner">
        <div style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(76,141,246,.18)", color: "#9fbaf2", display: "grid", placeItems: "center", flexShrink: 0 }}>
          <I name="user" size={16}/>
        </div>
        <div style={{minWidth:0}}>
          <div style={{fontSize:14, fontWeight:600, color: "var(--dark-fg)"}}>ABC Refrigeration Pty Ltd</div>
          <div className="t-xs" style={{color: "var(--dark-dim)"}}>Trade account · tier 2 · 30-day terms</div>
        </div>
        <span className="badge" style={{background: "rgba(31,122,74,.18)", color: "#8ad3a8"}}>
          <I name="check" size={10}/>Account pricing unlocked
        </span>
        <span className="grow"/>
        <button className="btn btn-ghost btn-sm cart-banner-btn"><I name="upload" size={12}/>Import CSV</button>
        <button className="btn btn-ghost btn-sm cart-banner-btn"><I name="download" size={12}/>Export quote</button>
        <button className="btn btn-ghost btn-sm cart-banner-btn">Save draft</button>
      </div>

      <div style={{ padding: "24px 28px 8px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap:12, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow mb8">Order Sheet</div>
          <h1 className="t-h1">Your cart · {lines.length} {lines.length===1?"line":"lines"}</h1>
          <div className="t-sm mute mt4">Draft #7 · last saved 2 minutes ago</div>
        </div>
        <button className="btn btn-dark" onClick={() => nav("browse")}>
          <I name="plus" size={14}/> Add products
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, padding: "16px 28px 48px", alignItems: "flex-start" }}>
        {/* Table */}
        <div className="card">
          {lines.length === 0 ? (
            <div style={{ padding: 80, textAlign: "center" }}>
              <div className="mute mb16" style={{fontSize:40}}><I name="cart" size={40}/></div>
              <div className="t-h3 mb8">Your cart is empty</div>
              <p className="t-sm mute mb16">Add products from the catalog to start a quote.</p>
              <button className="btn btn-heat" onClick={()=>nav("browse")}>Browse catalog <I name="arrow_right" size={14}/></button>
            </div>
          ) : (
            <table className="ord-table">
              <thead>
                <tr>
                  <th style={{width:60}}></th>
                  <th>Product</th>
                  <th style={{width:100}}>SKU</th>
                  <th style={{width:110}}>Unit price</th>
                  <th style={{width:120}}>Qty</th>
                  <th style={{width:110}}>Line total</th>
                  <th style={{width:100}}>Stock</th>
                  <th style={{width:32}}></th>
                </tr>
              </thead>
              <tbody>
                {lines.map(l => (
                  <tr key={l.id}>
                    <td>
                      <div style={{ width: 48, height: 48, borderRadius: 6, background:"linear-gradient(150deg, #1a2642, #0f1829)", display:"grid", placeItems:"center" }}>
                        <ProductIllus kind={l.p.illus}/>
                      </div>
                    </td>
                    <td>
                      <div style={{fontWeight:600, fontSize:13, cursor:"pointer"}} onClick={()=>nav("pdp",{id:l.id})}>{l.p.name}</div>
                      <div className="t-xs mute mt4"><BrandMark brand={l.p.brand} size={11}/></div>
                    </td>
                    <td><span className="mono mute" style={{fontSize:12}}>{l.p.sku}</span></td>
                    <td><span className="num" style={{fontWeight:600}}>{fmtMoney(l.p.price)}</span></td>
                    <td>
                      <div className="qty">
                        <button className="qty-btn" onClick={()=>setQty(l.id, l.qty-1)}><I name="minus" size={12}/></button>
                        <input className="qty-val" value={l.qty} onChange={e=>setQty(l.id, parseInt(e.target.value||"1",10))}/>
                        <button className="qty-btn" onClick={()=>setQty(l.id, l.qty+1)}><I name="plus" size={12}/></button>
                      </div>
                    </td>
                    <td><span className="num" style={{fontWeight:700, fontSize:14}}>{fmtMoney(l.p.price * l.qty)}</span></td>
                    <td><StockBadge stock={l.p.stock}/></td>
                    <td>
                      <button className="qty-btn" style={{ width: 28, height: 28, background: "transparent", color: "var(--fg-mute)" }} onClick={()=>remove(l.id)}>
                        <I name="x" size={14}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Summary panel */}
        <div style={{ position: "sticky", top: 110, display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="info-card">
            <h3 className="t-h3 mb16">Order Summary</h3>
            <Row label="Subtotal" value={fmtMoney(subtotal)}/>
            <Row label={freight === 0 ? "Freight (Free · over $500)" : "Freight (VIC metro)"} value={fmtMoney(freight)}/>
            <Row label="GST (10%)" value={fmtMoney(gst)}/>
            {promoApplied && <Row label={<span className="ok">Promo · TRADE10</span>} value={<span className="ok">−{fmtMoney(subtotal*0.1)}</span>}/>}
            <hr className="hr mt12 mb12"/>
            <div className="flex ai-c jc-b">
              <div style={{fontSize:15, fontWeight:700}}>Total (inc GST)</div>
              <div className="num" style={{fontSize:24, fontWeight:700}}>{fmtMoney(promoApplied ? total - subtotal*0.1 : total)}</div>
            </div>

            {/* Promo */}
            <div className="flex gap8 mt16">
              <input className="input" style={{ height: 38, fontSize: 13 }} placeholder="Promo code" value={promo} onChange={e=>setPromo(e.target.value)}/>
              <button className="btn btn-dark btn-sm" onClick={()=>setPromoApplied(promo.toLowerCase()==="trade10")}>Apply</button>
            </div>
            {promo && !promoApplied && <div className="t-xs mute mt4">Try <span className="mono">TRADE10</span></div>}

            <button className="btn btn-heat btn-lg mt20" style={{width:"100%"}} disabled={lines.length===0}>
              Submit Order <I name="arrow_right" size={16}/>
            </button>
            <button className="btn btn-ghost btn-sm mt8" style={{width:"100%"}}>Save as quote instead</button>
          </div>

          <div className="info-card">
            <div className="flex ai-c gap8 mb8">
              <I name="truck" size={14} color="var(--heat)"/>
              <div style={{fontSize:13, fontWeight:600}}>Delivery estimate</div>
            </div>
            <div className="t-sm mute">
              Order today, arrives <strong style={{color:"var(--fg)"}}>tomorrow</strong> to VIC metro.
              Regional VIC: 2 business days. Interstate: 3–5.
            </div>
          </div>

          <div className="info-card">
            <div className="flex ai-c gap8 mb8">
              <I name="shield" size={14} color="var(--ok)"/>
              <div style={{fontSize:13, fontWeight:600}}>30-day terms available</div>
            </div>
            <div className="t-sm mute">Tier 2 accounts & above. Invoice on dispatch, payment due 30 days.</div>
          </div>
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

const Row = ({label, value}) => (
  <div className="flex ai-c jc-b" style={{padding: "6px 0"}}>
    <div className="t-sm dim">{label}</div>
    <div className="num" style={{fontSize:14, fontWeight:600}}>{value}</div>
  </div>
);

window.Cart = Cart;
