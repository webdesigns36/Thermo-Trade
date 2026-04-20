/* global React, I, Footer */

const { useState: useStateTrade } = React;

const TradeSignup = ({ nav }) => {
  const [step, setStep] = useStateTrade(1);
  const [form, setForm] = useStateTrade({
    company: "", abn: "", trade: "", licenseType: "arc",
    name: "", email: "", phone: "", address: "",
    volume: "medium", terms: false,
  });
  const up = (k, v) => setForm({ ...form, [k]: v });

  return (
    <div className="screen active" data-screen-label="Trade Signup">
      <div style={{ display: "grid", gridTemplateColumns: "480px 1fr", minHeight: 700 }}>
        {/* Left side — benefits */}
        <div style={{
          padding: 48,
          background: `
            radial-gradient(ellipse 60% 50% at 0% 0%, var(--heat-soft), transparent 60%),
            radial-gradient(ellipse 60% 60% at 100% 100%, var(--cool-soft), transparent 60%),
            var(--bg-2)
          `,
          borderRight: "1px solid var(--line)",
          position: "sticky", top: 0, alignSelf: "start", minHeight: 700,
        }}>
          <div className="eyebrow mb12">Open a Trade Account</div>
          <h1 className="t-h1" style={{ lineHeight: 1.1 }}>
            Built for trades,<br/>priced for volume.
          </h1>
          <p className="dim mt16" style={{ fontSize: 15, lineHeight: 1.6 }}>
            Join 1,400+ installers, refrig mechanics and plumbers buying through Thermo Trade.
            Three-minute application, 24-hour approval.
          </p>

          <div style={{ marginTop: 32 }}>
            {[
              { i:"dollar", t:"Tier-based trade pricing", s:"Starts at 10% off retail; tier up as volume grows." },
              { i:"calendar", t:"30-day payment terms", s:"Invoice on dispatch, no drawdowns on cashflow." },
              { i:"truck", t:"Priority dispatch", s:"Trade orders jump the queue — same day before 2pm." },
              { i:"note", t:"Bulk quoting & CSV import", s:"Paste your BOQ, get itemised quote in minutes." },
              { i:"user", t:"Dedicated account manager", s:"One point of contact for pricing, specs, chasing." },
            ].map(b => (
              <div key={b.t} className="benefit">
                <div className="benefit-icon"><I name={b.i} size={20}/></div>
                <div>
                  <div style={{fontSize:14, fontWeight:600}}>{b.t}</div>
                  <div className="t-sm mute mt4">{b.s}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, padding: 16, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)" }}>
            <div className="flex ai-c gap10 mb8">
              <I name="shield" size={16} color="var(--ok)"/>
              <span style={{fontSize:13, fontWeight:600}}>Credit-check friendly</span>
            </div>
            <div className="t-sm mute">Cash-on-dispatch accounts approved instantly. Terms accounts reviewed within 24h business.</div>
          </div>
        </div>

        {/* Right side — form */}
        <div style={{ padding: 48, overflow: "auto" }}>
          {/* Steps */}
          <div className="flex ai-c gap16 mb32">
            {[1,2,3].map(n => (
              <div key={n} className="flex ai-c gap8">
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: step >= n ? "var(--heat)" : "var(--surface-2)",
                  color: step >= n ? "#fff" : "var(--fg-mute)",
                  display:"grid", placeItems:"center",
                  fontSize: 13, fontWeight: 700,
                  border: step===n ? "2px solid #fff3" : "none",
                }}>{step > n ? <I name="check" size={14}/> : n}</div>
                <span style={{fontSize:13, color: step >= n ? "var(--fg)" : "var(--fg-mute)", fontWeight: step===n?600:400}}>
                  {["Business","Contact","Terms"][n-1]}
                </span>
                {n < 3 && <div style={{ width: 40, height: 1, background: "var(--line-2)" }}/>}
              </div>
            ))}
          </div>

          {step === 1 && (
            <>
              <h2 className="t-h2 mb8">Tell us about the business</h2>
              <p className="t-sm dim mb24">We use this to verify your trade license and set the right pricing tier.</p>
              <div className="split-2">
                <div>
                  <label className="field-label">Business / trading name *</label>
                  <input className="input" value={form.company} onChange={e=>up("company", e.target.value)} placeholder="e.g. ABC Refrigeration Pty Ltd"/>
                </div>
                <div>
                  <label className="field-label">ABN *</label>
                  <input className="input mono" value={form.abn} onChange={e=>up("abn", e.target.value)} placeholder="12 345 678 901"/>
                </div>
              </div>
              <div className="mt16">
                <label className="field-label">Trade *</label>
                <select className="select" value={form.trade} onChange={e=>up("trade", e.target.value)}>
                  <option value="">Select your primary trade…</option>
                  <option value="ac">Air-conditioning installer</option>
                  <option value="refrig">Refrigeration mechanic</option>
                  <option value="plumb">Plumber / gasfitter</option>
                  <option value="elec">Electrician</option>
                  <option value="build">Builder / contractor</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="mt16">
                <label className="field-label">License type *</label>
                <div className="flex gap10">
                  {[{id:"arc",l:"ARC"},{id:"plum",l:"Plumbers"},{id:"elec",l:"Electrical"},{id:"other",l:"Other"}].map(o=>(
                    <label key={o.id} style={{
                      flex: 1, padding: "10px 14px", border: "1.5px solid " + (form.licenseType===o.id?"var(--heat)":"var(--line-2)"),
                      borderRadius: "var(--r)", cursor: "pointer", display:"flex", alignItems:"center", gap:8,
                      background: form.licenseType===o.id?"var(--heat-soft)":"transparent",
                      transition:"all .15s",
                    }}>
                      <input type="radio" style={{accentColor:"var(--heat)"}} checked={form.licenseType===o.id} onChange={()=>up("licenseType", o.id)}/>
                      <span style={{fontSize:13, fontWeight: form.licenseType===o.id?600:400, color: form.licenseType===o.id?"var(--heat)":"var(--fg)"}}>{o.l}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt16">
                <label className="field-label">License number *</label>
                <input className="input mono" placeholder="AU00000"/>
              </div>
              <div className="flex jc-e mt32">
                <button className="btn btn-heat btn-lg" onClick={()=>setStep(2)}>Continue <I name="arrow_right" size={16}/></button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="t-h2 mb8">Who should we talk to?</h2>
              <p className="t-sm dim mb24">This is your primary account contact for orders and delivery.</p>
              <div className="split-2">
                <div><label className="field-label">Full name *</label><input className="input" value={form.name} onChange={e=>up("name",e.target.value)}/></div>
                <div><label className="field-label">Role</label><input className="input" placeholder="e.g. Owner, Estimator"/></div>
              </div>
              <div className="split-2 mt16">
                <div><label className="field-label">Email *</label><input className="input" type="email" value={form.email} onChange={e=>up("email",e.target.value)} placeholder="name@company.com.au"/></div>
                <div><label className="field-label">Mobile *</label><input className="input mono" value={form.phone} onChange={e=>up("phone",e.target.value)} placeholder="04XX XXX XXX"/></div>
              </div>
              <div className="mt16">
                <label className="field-label">Delivery address *</label>
                <input className="input" placeholder="Street address"/>
                <div className="split-2 mt8">
                  <input className="input" placeholder="Suburb"/>
                  <div className="flex gap8">
                    <select className="select" style={{ width: 100 }}><option>VIC</option><option>NSW</option><option>QLD</option><option>WA</option><option>SA</option><option>TAS</option><option>NT</option><option>ACT</option></select>
                    <input className="input mono" placeholder="Postcode"/>
                  </div>
                </div>
              </div>
              <div className="mt16">
                <label className="field-label">Monthly spend estimate</label>
                <div className="flex gap10">
                  {[
                    {id:"small", l:"Up to $2k"},
                    {id:"medium", l:"$2k – $10k"},
                    {id:"large", l:"$10k – $30k"},
                    {id:"xl", l:"$30k+"},
                  ].map(o=>(
                    <label key={o.id} style={{
                      flex: 1, padding: "10px 12px", border: "1.5px solid " + (form.volume===o.id?"var(--heat)":"var(--line-2)"),
                      borderRadius: "var(--r)", cursor: "pointer", textAlign:"center",
                      background: form.volume===o.id?"var(--heat-soft)":"transparent",
                      fontSize: 13, fontWeight: form.volume===o.id?600:400, color: form.volume===o.id?"var(--heat)":"var(--fg)",
                      transition:"all .15s",
                    }}>
                      <input type="radio" style={{display:"none"}} checked={form.volume===o.id} onChange={()=>up("volume", o.id)}/>
                      {o.l}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex jc-b mt32">
                <button className="btn btn-ghost btn-lg" onClick={()=>setStep(1)}><I name="arrow_left" size={14}/>Back</button>
                <button className="btn btn-heat btn-lg" onClick={()=>setStep(3)}>Continue <I name="arrow_right" size={16}/></button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="t-h2 mb8">Almost there</h2>
              <p className="t-sm dim mb24">Review & submit. We'll confirm by email within 24 business hours.</p>
              <div className="info-card mb16">
                <div className="label mb8">Summary</div>
                <table style={{width:"100%", fontSize:13}}>
                  <tbody>
                    <tr><td className="mute" style={{padding:"4px 0", width:"40%"}}>Business</td><td>{form.company || "—"}</td></tr>
                    <tr><td className="mute" style={{padding:"4px 0"}}>ABN</td><td className="mono">{form.abn || "—"}</td></tr>
                    <tr><td className="mute" style={{padding:"4px 0"}}>Contact</td><td>{form.name || "—"}</td></tr>
                    <tr><td className="mute" style={{padding:"4px 0"}}>Email</td><td>{form.email || "—"}</td></tr>
                  </tbody>
                </table>
              </div>
              <label className="flex gap10 ai-s" style={{cursor:"pointer"}}>
                <input type="checkbox" style={{marginTop:3, accentColor:"var(--heat)"}} checked={form.terms} onChange={e=>up("terms", e.target.checked)}/>
                <span className="t-sm dim">I agree to the <a className="btn-text" style={{display:"inline"}}>trade terms</a> and confirm that the information above is accurate. Thermo Trade may verify license details with the relevant authority.</span>
              </label>
              <div className="flex jc-b mt32">
                <button className="btn btn-ghost btn-lg" onClick={()=>setStep(2)}><I name="arrow_left" size={14}/>Back</button>
                <button className="btn btn-heat btn-lg" disabled={!form.terms} onClick={()=>setStep(4)}>
                  Submit application <I name="check" size={16}/>
                </button>
              </div>
            </>
          )}

          {step === 4 && (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ width: 72, height: 72, margin: "0 auto", background: "var(--ok)", borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff" }}>
                <I name="check" size={36}/>
              </div>
              <h2 className="t-h1 mt24">Application received</h2>
              <p className="dim mt12">
                We've emailed a confirmation to <strong style={{color:"var(--fg)"}}>{form.email || "your inbox"}</strong>.
                Expect a follow-up within 24 business hours.
              </p>
              <div className="flex jc-c gap10 mt24">
                <button className="btn btn-dark" onClick={()=>nav("home")}>Back to home</button>
                <button className="btn btn-heat" onClick={()=>nav("browse")}>Start browsing <I name="arrow_right" size={14}/></button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer nav={nav}/>
    </div>
  );
};

window.TradeSignup = TradeSignup;
