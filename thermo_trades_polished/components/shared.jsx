/* global React, I, ProductIllus, CATEGORIES, BRANDS, PRODUCTS, DEALS, POPULAR, HITACHI_SERIES, findProduct, productsByCat */

const { useState, useEffect, useMemo, useRef } = React;

// ═══════════════════════════════════════════════════════════════════
// Shared primitives
// ═══════════════════════════════════════════════════════════════════

// Logo mark — custom, original: stylized "T" with thermal-arrow
const LogoMark = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="30" height="30" rx="7" fill="#0f1829" stroke="rgba(255,255,255,.12)"/>
    <path d="M7 10 L21 10 L21 13 L16.5 13 L16.5 24 L13.5 24 L13.5 13 L9 13 Z" fill="#eef2fb"/>
    <path d="M21 16 L26 19 L21 22 Z" fill="#ff6a24"/>
    <circle cx="24" cy="10" r="1.6" fill="#ff6a24"/>
  </svg>
);

// Format dollars as AU
const fmtMoney = (n) => "$" + n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtMoneyR = (n) => "$" + Math.round(n).toLocaleString("en-AU");

// Stock badge helper
const StockBadge = ({ stock }) => {
  if (stock === 0) return <span className="badge badge-err"><span className="dot dot-err"/>Out of stock</span>;
  if (stock < 15)  return <span className="badge badge-warn"><span className="dot dot-warn"/>Low — {stock} left</span>;
  return <span className="badge badge-ok"><span className="dot dot-ok"/>In stock · {stock}</span>;
};

// Brand wordmark — rendered text with small mark
const BrandMark = ({ brand, size = 18 }) => {
  const stylized = {
    "Hitachi":   { mark: "◆", color: "#d7a94a" },
    "Iccons":    { mark: "▲", color: "#aab5cc" },
    "iCool":     { mark: "❋", color: "#5aa2ff" },
    "vLock":     { mark: "⌇", color: "#aab5cc" },
    "Nitto":     { mark: "●", color: "#e35a5a" },
    "RBM":       { mark: "■", color: "#aab5cc" },
    "Perkins":   { mark: "◈", color: "#4c8df6" },
    "Kerlong":   { mark: "◇", color: "#aab5cc" },
  };
  const s = stylized[brand] || { mark: "·", color: "#aab5cc" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: size, fontWeight: 700, letterSpacing: ".04em" }}>
      <span style={{ color: s.color, fontSize: size * 0.8 }}>{s.mark}</span>
      <span style={{ color: "inherit", fontFamily: '"Inter Tight", sans-serif' }}>{brand}</span>
    </span>
  );
};

// Utility bar
const UtilBar = ({ nav }) => (
  <div className="util-bar">
    <span className="flex ai-c gap6"><I name="pin" size={12}/> 31 / 191–195 Greens Rd, Dandenong South VIC</span>
    <span className="sep">·</span>
    <span className="flex ai-c gap6"><I name="clock" size={12}/> Mon – Fri · 7am – 5pm</span>
    <span className="sep">·</span>
    <span className="flex ai-c gap6" style={{color:"var(--fg)"}}><I name="phone" size={12}/> (03) 9008 4540</span>
    <span className="grow"/>
    <span className="flex ai-c gap10">
      <span className="mute" style={{fontSize:11}}>Free freight over $500 in VIC</span>
      <span className="sep">·</span>
      <span className="util-cta" onClick={() => nav("trade")}>Open a Trade Account <I name="arrow_right" size={12}/></span>
    </span>
  </div>
);

// Top nav
const TopNav = ({ page, nav, cartCount, openSearch }) => (
  <nav className="nav">
    <div className="logo" onClick={() => nav("home")}>
      <LogoMark/>
      <span>Thermo<span style={{color:"var(--heat)"}}>·</span>Trade</span>
    </div>
    <div className="nav-links">
      <div className={`nav-link ${page==="home"?"active":""}`} onClick={() => nav("home")}>Home</div>
      <div className={`nav-link ${page==="browse"?"active":""}`} onClick={() => nav("browse")}>All Products <I name="chevron_down" size={12} color="currentColor"/></div>
      <div className={`nav-link ${page==="hitachi"?"active":""}`} onClick={() => nav("hitachi")}>Hitachi</div>
      <div className={`nav-link ${page==="trade"?"active":""}`} onClick={() => nav("trade")}>Trade Account</div>
      <div className={`nav-link ${page==="about"?"active":""}`} onClick={() => nav("about")}>About</div>
      <div className={`nav-link ${page==="contact"?"active":""}`} onClick={() => nav("contact")}>Contact</div>
    </div>
    <div className="nav-actions">
      <div className="search-nav" onClick={openSearch}>
        <I name="search" size={14} color="var(--fg-mute)"/>
        <input placeholder="Search products…" onKeyDown={e=> e.key === "Enter" && nav("browse")}/>
        <kbd>⌘K</kbd>
      </div>
      <div className="nav-cart" onClick={() => nav("cart")}>
        <I name="cart" size={14}/>
        <span>Cart</span>
        <div className="cart-count">{cartCount}</div>
      </div>
    </div>
  </nav>
);

// Product card
const ProductCard = ({ p, onOpen, onAdd }) => (
  <div className="prod" onClick={() => onOpen(p.id)}>
    <div className="prod-media">
      {p.tags?.includes("deal") && (
        <span className="overlay-badge badge badge-heat"><I name="flame" size={10}/>Deal</span>
      )}
      <div className="fav-btn" onClick={(e)=> e.stopPropagation()}><I name="heart" size={14}/></div>
      <ProductIllus kind={p.illus}/>
    </div>
    <div className="prod-body">
      <div className="prod-brand">{p.brand}</div>
      <div className="prod-name">{p.name}</div>
      <div className="prod-sku">{p.sku}</div>
      <div className="prod-price-row">
        {p.rrp ? (
          <>
            <span className="prod-price" style={{color:"var(--heat)"}}>{fmtMoney(p.price)}</span>
            <span className="prod-price-was">{fmtMoney(p.rrp)}</span>
          </>
        ) : (
          <span className="prod-price">{fmtMoney(p.price)}</span>
        )}
        <span className="prod-gst">+ GST / {p.unit}</span>
      </div>
      <div className="mt4"><StockBadge stock={p.stock}/></div>
    </div>
    <div className="prod-actions">
      <QtySmall />
      <button className="btn btn-heat btn-sm" style={{flex:1}} onClick={(e)=>{ e.stopPropagation(); onAdd(p.id); }}>
        Add to Cart
      </button>
    </div>
  </div>
);

// Qty picker – lightweight, uncontrolled-for-self
const QtySmall = ({ initial = 1, min = 1, onChange }) => {
  const [v, setV] = useState(initial);
  const set = (x) => { const vv = Math.max(min, x); setV(vv); onChange?.(vv); };
  return (
    <div className="qty" onClick={(e)=> e.stopPropagation()}>
      <button className="qty-btn" onClick={() => set(v - 1)}><I name="minus" size={12}/></button>
      <input className="qty-val" value={v} onChange={e => set(parseInt(e.target.value || "1",10))}/>
      <button className="qty-btn" onClick={() => set(v + 1)}><I name="plus" size={12}/></button>
    </div>
  );
};

// Toast
const Toast = ({ msg, show }) => (
  <div className={`toast ${show?"show":""}`}>
    <I name="check" size={16}/>
    <span>{msg}</span>
  </div>
);

// ── FOOTER ──
const Footer = ({ nav }) => (
  <div className="footer">
    <div className="footer-grid">
      <div>
        <div className="flex ai-c gap10 mb12">
          <LogoMark size={28}/>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--dark-fg)" }}>
            Thermo<span style={{color:"var(--heat)"}}>·</span>Trade
          </span>
        </div>
        <p className="t-sm mute" style={{ maxWidth: 320 }}>
          Australia's most complete HVAC trade supply. Units, copper, duct and fittings —
          dispatched same-day from our Dandenong South warehouse.
        </p>
        <div className="mt16 flex gap8">
          <span className="badge badge-cool"><I name="award" size={10}/>Authorised Hitachi Distributor</span>
        </div>
        <div className="mt16 flex gap8" style={{flexWrap:"wrap"}}>
          <span className="badge badge-ghost">ABN 12 345 678 901</span>
          <span className="badge badge-ghost">ARC AU00000</span>
        </div>
      </div>
      <div className="footer-col">
        <h4>Shop</h4>
        <a onClick={() => nav("browse")}>All Products</a>
        <a onClick={() => nav("hitachi")}>Hitachi Units</a>
        <a onClick={() => nav("browse")}>Flexi Duct</a>
        <a onClick={() => nav("browse")}>Pair Coil</a>
        <a onClick={() => nav("browse")}>Strut & Support</a>
        <a onClick={() => nav("browse")}>Consumables</a>
      </div>
      <div className="footer-col">
        <h4>Account</h4>
        <a onClick={() => nav("trade")}>Open Trade Account</a>
        <a>Sign In</a>
        <a onClick={() => nav("cart")}>Cart / Quote</a>
        <a>Order History</a>
        <a>Download Price List</a>
      </div>
      <div className="footer-col">
        <h4>Support</h4>
        <a onClick={() => nav("contact")}>Contact Us</a>
        <a>Shipping & Returns</a>
        <a>Trade Terms</a>
        <a>Warranty</a>
        <a>Product Datasheets</a>
      </div>
      <div className="footer-col">
        <h4>Get in Touch</h4>
        <div className="t-sm dim mb8 flex ai-c gap8"><I name="phone" size={14}/> (03) 9008 4540</div>
        <div className="t-sm dim mb8 flex ai-c gap8"><I name="mail" size={14}/> sales@thermotrade.com.au</div>
        <div className="t-sm dim mb8 flex ai-s gap8" style={{maxWidth:220}}>
          <I name="pin" size={14}/>
          <span>31 / 191–195 Greens Rd<br/>Dandenong South, VIC 3175</span>
        </div>
        <div className="t-sm dim flex ai-c gap8"><I name="clock" size={14}/> Mon–Fri 7am–5pm</div>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© 2026 Thermo Trade Pty Ltd. All rights reserved.</span>
      <span className="flex gap16">
        <a>Privacy</a>
        <a>Terms</a>
        <a>Cookies</a>
      </span>
    </div>
  </div>
);

Object.assign(window, {
  LogoMark, fmtMoney, fmtMoneyR, StockBadge, BrandMark,
  UtilBar, TopNav, ProductCard, QtySmall, Toast, Footer,
});
