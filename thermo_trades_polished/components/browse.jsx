/* global React, I, ProductIllus, ProductCard, QtySmall, StockBadge, BrandMark, fmtMoney, CATEGORIES, BRANDS, PRODUCTS, Footer */

const { useState: useStateBrowse, useMemo: useMemoBrowse } = React;

const Browse = ({ nav, onAdd, filter }) => {
  const [cat, setCat] = useStateBrowse(filter?.cat || "all");
  const [brands, setBrands] = useStateBrowse([]);
  const [sort, setSort] = useStateBrowse("popular");
  const [view, setView] = useStateBrowse("grid");
  const [priceMin, setPriceMin] = useStateBrowse("");
  const [priceMax, setPriceMax] = useStateBrowse("");
  const [q, setQ] = useStateBrowse("");

  const toggleBrand = (b) => setBrands(bs => bs.includes(b) ? bs.filter(x=>x!==b) : [...bs, b]);

  const list = useMemoBrowse(() => {
    let r = [...PRODUCTS];
    if (cat !== "all") r = r.filter(p => p.cat === cat);
    if (brands.length) r = r.filter(p => brands.includes(p.brand));
    if (priceMin) r = r.filter(p => p.price >= Number(priceMin));
    if (priceMax) r = r.filter(p => p.price <= Number(priceMax));
    if (q) {
      const Q = q.toLowerCase();
      r = r.filter(p =>
        p.name.toLowerCase().includes(Q) ||
        p.sku.toLowerCase().includes(Q) ||
        p.brand.toLowerCase().includes(Q));
    }
    if (sort === "price_asc") r.sort((a,b)=>a.price-b.price);
    else if (sort === "price_desc") r.sort((a,b)=>b.price-a.price);
    else if (sort === "name") r.sort((a,b)=>a.name.localeCompare(b.name));
    else if (sort === "stock") r.sort((a,b)=>b.stock-a.stock);
    return r;
  }, [cat, brands, sort, priceMin, priceMax, q]);

  const activeCat = CATEGORIES.find(c => c.id === cat);

  return (
    <div className="screen active" data-screen-label="Browse">
      <div className="crumbs">
        <a onClick={() => nav("home")}>home</a>
        <span className="sep">/</span>
        <a onClick={() => setCat("all")}>all-products</a>
        {activeCat && <>
          <span className="sep">/</span>
          <span className="current">{activeCat.id}</span>
        </>}
      </div>

      {/* Page header */}
      <div style={{ padding: "28px 28px 16px", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap" style={{ maxWidth: "none", padding: 0 }}>
          <div className="eyebrow mb8">Catalog</div>
          <div className="flex jc-b ai-e gap16" style={{flexWrap:"wrap"}}>
            <div>
              <h1 className="t-h1">{activeCat ? activeCat.name : "All Products"}</h1>
              <p className="t-sm dim mt4">
                {activeCat ? activeCat.desc : "Every line we stock — 2,000+ SKUs across HVAC, refrigeration, and plumbing adjacent."}
              </p>
            </div>
            <div style={{ minWidth: 360, maxWidth: 440, flex: 1 }}>
              <div className="search-nav" style={{ width: "100%", height: 42 }}>
                <I name="search" size={14} color="var(--fg-mute)"/>
                <input
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  placeholder="Search within category…"
                  style={{ fontSize: 14 }}
                />
                {q && <span style={{ cursor: "pointer", color: "var(--fg-mute)" }} onClick={() => setQ("")}><I name="x" size={12}/></span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category pill row */}
      <div style={{ padding: "14px 28px", borderBottom: "1px solid var(--line)", display: "flex", gap: 8, overflowX: "auto" }}>
        <div className={`chip ${cat==="all"?"active":""}`} onClick={() => setCat("all")}>All</div>
        {CATEGORIES.map(c => (
          <div key={c.id} className={`chip ${cat===c.id?"active":""}`} onClick={() => setCat(c.id)}>
            {c.name}
          </div>
        ))}
      </div>

      {/* Body */}
      <div style={{ display: "flex", minHeight: 600 }}>
        {/* Sidebar */}
        <aside className="filter-sidebar">
          <div className="filter-section">
            <div className="filter-head">
              <div className="filter-title">Brand</div>
              {brands.length > 0 && <span className="btn-text" style={{fontSize:11}} onClick={() => setBrands([])}>Clear</span>}
            </div>
            {BRANDS.map(b => {
              const on = brands.includes(b.name);
              const count = PRODUCTS.filter(p => p.brand === b.name && (cat==="all" || p.cat===cat)).length;
              return (
                <div key={b.id} className="filter-opt" onClick={() => toggleBrand(b.name)}>
                  <div className={`check ${on?"on":""}`}/>
                  <span>{b.name}</span>
                  <span className="count">{count}</span>
                </div>
              );
            })}
          </div>
          <hr className="hr"/>
          <div className="filter-section" style={{marginTop:20}}>
            <div className="filter-head"><div className="filter-title">Price (ex GST)</div></div>
            <div className="price-range">
              <input placeholder="Min" value={priceMin} onChange={e=>setPriceMin(e.target.value)}/>
              <input placeholder="Max" value={priceMax} onChange={e=>setPriceMax(e.target.value)}/>
            </div>
          </div>
          <hr className="hr"/>
          <div className="filter-section" style={{marginTop:20}}>
            <div className="filter-head"><div className="filter-title">Stock</div></div>
            <div className="filter-opt"><div className="check on"/><span>In stock only</span></div>
            <div className="filter-opt"><div className="check"/><span>Incl. back-order</span></div>
          </div>
          <hr className="hr"/>
          <div className="filter-section" style={{marginTop:20}}>
            <div className="filter-head"><div className="filter-title">Compliance</div></div>
            <div className="filter-opt"><div className="check"/><span>AS/NZS certified</span></div>
            <div className="filter-opt"><div className="check"/><span>GEMS registered</span></div>
            <div className="filter-opt"><div className="check"/><span>ARC license req.</span></div>
          </div>
          <hr className="hr"/>
          <div className="filter-section" style={{marginTop:20}}>
            <div className="filter-head"><div className="filter-title">R-Value (duct)</div></div>
            {["R1.0","R1.5","R2.0","R2.5"].map(r =>
              <div key={r} className="filter-opt"><div className="check"/><span>{r}</span></div>
            )}
          </div>
        </aside>

        {/* Main */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="toolbar">
            <span className="result-count">
              <strong style={{color:"var(--fg)"}}>{list.length}</strong> products
            </span>
            {brands.map(b => (
              <span key={b} className="badge badge-cool" style={{cursor:"pointer"}} onClick={() => toggleBrand(b)}>
                {b} <I name="x" size={10}/>
              </span>
            ))}
            <span className="grow"/>
            <span className="label" style={{fontSize:11}}>Sort</span>
            <select className="select" style={{ height: 34, width: 170, fontSize: 13 }} value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="price_asc">Price · Low to High</option>
              <option value="price_desc">Price · High to Low</option>
              <option value="name">A–Z</option>
              <option value="stock">Highest Stock</option>
            </select>
            <div className="view-toggle">
              <button className={view==="grid"?"active":""} onClick={()=>setView("grid")}><I name="grid" size={14}/></button>
              <button className={view==="list"?"active":""} onClick={()=>setView("list")}><I name="list" size={14}/></button>
            </div>
          </div>

          {list.length === 0 && (
            <div style={{ padding: "80px 40px", textAlign: "center" }}>
              <div className="mute" style={{fontSize:48, marginBottom:12}}>∅</div>
              <div className="t-h3 mb8">No products match those filters</div>
              <p className="t-sm mute">Try loosening the filters or searching a different term.</p>
            </div>
          )}

          {view === "grid" ? (
            <div className="prod-grid">
              {list.map(p => (
                <ProductCard key={p.id} p={p} onOpen={(id)=>nav("pdp", {id})} onAdd={onAdd}/>
              ))}
            </div>
          ) : (
            <div className="prod-list">
              {list.map(p => (
                <div key={p.id} className="prod-row" onClick={()=>nav("pdp",{id:p.id})}>
                  <div className="img"><ProductIllus kind={p.illus}/></div>
                  <div>
                    <div className="prod-brand">{p.brand}</div>
                    <div className="t-h3" style={{fontSize:15, marginTop:2}}>{p.name}</div>
                    <div className="flex ai-c gap12 mt8">
                      <span className="prod-sku">{p.sku}</span>
                      <StockBadge stock={p.stock}/>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    {p.rrp && <div className="prod-price-was">{fmtMoney(p.rrp)}</div>}
                    <div className="num" style={{fontSize:19, fontWeight:700, color: p.rrp?"var(--heat)":"var(--fg)"}}>{fmtMoney(p.price)}</div>
                    <div className="t-xs mute">+ GST / {p.unit}</div>
                    <button className="btn btn-heat btn-sm mt8" onClick={e=>{e.stopPropagation(); onAdd(p.id);}}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

window.Browse = Browse;
