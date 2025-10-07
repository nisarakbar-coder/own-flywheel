export const metadata = {
  title: "SRH – Billing Flow",
};

export default function Page() {
  return (
    <div className="wrap">
      <style>{`
  :root{
    --bg:#0f1217; --panel:#121621; --muted:#6b7280; --text:#e6eef9;
    --accent:#86f1c2; --accent2:#66d9ff; --warn:#f6c177;
    --shadow:0 8px 28px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.02);
    --radius:18px;
  }
  html,body{background:var(--bg); color:var(--text); font: 15px/1.45 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif; margin:0}
  .wrap{max-width:1200px; margin:36px auto 96px; padding:0 20px}
  h1{font-size:28px; letter-spacing:.2px; margin:0 0 8px}
  .sub{color:var(--muted); margin:0 0 24px}

  /* Legend */
  .legend{display:flex; gap:18px; flex-wrap:wrap; margin:8px 0 22px}
  .legend span{display:flex; align-items:center; gap:8px; color:var(--muted)}
  .dot{width:10px; height:10px; border-radius:50%}
  .d1{background:var(--accent2)} .d2{background:var(--accent)} .d3{background:var(--warn)}

  /* Lanes */
  .lane{background:linear-gradient(180deg, rgba(255,255,255,.02), transparent 48%), var(--panel);
        border-radius:var(--radius); padding:18px; margin:14px 0 22px; box-shadow:var(--shadow)}
  .lane h3{margin:0 0 12px; font-size:14px; text-transform:uppercase; letter-spacing:.08em; color:#b5bfd1}
  .row{display:grid; grid-template-columns:repeat(6, minmax(140px,1fr)); gap:18px}
  @media (max-width:1100px){ .row{grid-template-columns:repeat(3, minmax(160px,1fr))} }
  @media (max-width:700px){ .row{grid-template-columns:1fr} }

  /* Cards */
  .card{
    position:relative; background:#0f141e; border:1px solid rgba(255,255,255,.06);
    border-radius:16px; padding:16px 14px 16px; min-height:110px; box-shadow:var(--shadow)
  }
  .card h4{margin:0 0 8px; font-size:16px}
  .card p{margin:0; color:#aab3c2; font-size:13px}
  .muted{color:#94a3b8}
  .tag{display:inline-flex; gap:6px; align-items:center; border:1px solid rgba(255,255,255,.08);
       padding:3px 9px; border-radius:999px; font-size:12px; color:#bcd2ee; background:#0d121a; margin-top:8px}
  .tag .chip{width:8px; height:8px; border-radius:50%}

  /* Arrows */
  .arrow{
    position:absolute; right:-14px; top:50%; transform:translateY(-50%);
    width:0; height:0; border-top:9px solid transparent; border-bottom:9px solid transparent;
    border-left:14px solid var(--accent)
  }
  .arrowline{position:absolute; top:50%; right:-18px; width:18px; height:2px; background:var(--accent); opacity:.9}
  .row>.card:not(:last-child)::after{content:""; position:absolute; inset:auto -18px auto auto; top:50%; height:2px; width:18px; background:var(--accent); transform:translateY(-50%)}
  .row>.card:not(:last-child)::before{content:""; position:absolute; top:50%; right:-14px; transform:translateY(-50%); border-top:9px solid transparent; border-bottom:9px solid transparent; border-left:14px solid var(--accent)}

  /* Cross-lane connectors */
  .bridge{
    position:relative; margin:18px 0; height:44px
  }
  .bridge .wire{
    position:absolute; left:calc(16.66% - 9px); right:calc(66.66% - 9px);
    top:21px; height:2px; background:var(--accent2); opacity:.9
  }
  .bridge .wire::after{content:""; position:absolute; right:-8px; top:50%;
    transform:translateY(-50%); border-top:8px solid transparent; border-bottom:8px solid transparent; border-left:12px solid var(--accent2)}
  .bridge .label{
    position:absolute; left:50%; transform:translateX(-50%); top:-2px;
    background:#0b1018; border:1px solid rgba(255,255,255,.06); color:#bfe8ff;
    padding:4px 8px; border-radius:10px; font-size:12px
  }

  /* Footnotes */
  .notes{display:grid; gap:14px; grid-template-columns:repeat(4,1fr); margin-top:26px}
  @media (max-width:1000px){ .notes{grid-template-columns:1fr 1fr} }
  @media (max-width:620px){ .notes{grid-template-columns:1fr} }
  .note{background:var(--panel); border-radius:14px; padding:14px; box-shadow:var(--shadow)}
  .note h5{margin:0 0 6px; font-size:13px; color:#c9d7ef; text-transform:uppercase; letter-spacing:.06em}
  .code{font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace; background:#0b0f15; border:1px solid rgba(255,255,255,.08); padding:.5px 6px; border-radius:6px}
      `}</style>

      <h1>SRH Billing Flow</h1>
      <p className="sub">Linear view of how usage &amp; SLA events become invoices, collections, OPEX, and investor payouts.</p>

      <div className="legend">
        <span><i className="dot d1"></i> Telemetry / SLA inputs</span>
        <span><i className="dot d2"></i> Cashflow / Token movements</span>
        <span><i className="dot d3"></i> Alerts / Exceptions</span>
      </div>

      {/* LANE 1: Data & SLA -> Billing engine */}
      <section className="lane">
        <h3>Inputs → Billing Engine</h3>
        <div className="row">
          <div className="card">
            <h4>IoT Cloud (Metered)</h4>
            <p>Energy, uptime %, site visits</p>
            <div className="tag"><span className="chip d1"></span>Usage KPIs</div>
          </div>
          <div className="card">
            <h4>TMS (Tickets &amp; SLA)</h4>
            <p>Work orders, breach events</p>
            <div className="tag"><span className="chip d1"></span>SLA events</div>
          </div>
          <div className="card">
            <h4>Oracle Attestation</h4>
            <p>Merkle batches, HSM-signed proofs</p>
            <div className="tag"><span className="chip d1"></span>Signed proofs</div>
          </div>
          <div className="card">
            <h4>Billing Engine</h4>
            <p>Rating &amp; charging per tenancy</p>
            <p className="muted">Tariffs, penalties, discounts</p>
          </div>
          <div className="card">
            <h4>Invoice Generation</h4>
            <p>Per tenant &amp; period</p>
            <div className="tag"><span className="chip d2"></span>AR Invoices</div>
          </div>
          <div className="card">
            <h4>Collections</h4>
            <p>
              Fiat / Stablecoin / <span className="code">OWN</span>
            </p>
            <div className="tag"><span className="chip d2"></span>Cash-in</div>
          </div>
        </div>
      </section>

      {/* Bridge between lanes */}
      <div className="bridge">
        <div className="wire"></div>
        <div className="label">Attested KPIs drive rated billing</div>
      </div>

      {/* LANE 2: Treasury routing & payouts */}
      <section className="lane">
        <h3>Treasury → OPEX → Profits → Payouts</h3>
        <div className="row">
          <div className="card">
            <h4>Treasury</h4>
            <p>Allocates inflows (AR)</p>
            <p className="muted">Budgets &amp; policy rules</p>
          </div>
          <div className="card">
            <h4>OPEX &amp; Vendors</h4>
            <p>Maintenance, fuel, leases</p>
            <div className="tag"><span className="chip d2"></span>Disburse in OWN</div>
          </div>
          <div className="card">
            <h4>Profit Calc</h4>
            <p>Rev − OPEX − Fees</p>
            <div className="tag"><span className="chip d2"></span>Net profits</div>
          </div>
          <div className="card">
            <h4>DistributionVault</h4>
            <p>Tokenized vault for payouts</p>
            <div className="tag"><span className="chip d2"></span>ERC-4626</div>
          </div>
          <div className="card">
            <h4>Investors</h4>
            <p>ARVA holders receive yield</p>
            <div className="tag"><span className="chip d2"></span>Yield in OWN</div>
          </div>
          <div className="card">
            <h4>Exchange</h4>
            <p>
              Swap <span className="code">OWN</span> ↔ Fiat/Stables
            </p>
            <p className="muted">Liquidity &amp; off-ramp</p>
          </div>
        </div>
      </section>

      {/* Exceptions */}
      <section className="lane">
        <h3>Exceptions &amp; adjustments</h3>
        <div className="row">
          <div className="card">
            <h4>SLA Breach Credits</h4>
            <p>Auto credit notes when uptime &lt; target</p>
            <div className="tag"><span className="chip d3"></span>Credit memo</div>
          </div>
          <div className="card">
            <h4>Disputes &amp; Re-rating</h4>
            <p>Ticketed disputes → re-bill workflow</p>
            <div className="tag"><span className="chip d3"></span>Adjusted invoice</div>
          </div>
          <div className="card">
            <h4>Dunning</h4>
            <p>Reminders, partial payments, penalties</p>
            <div className="tag"><span className="chip d3"></span>AR follow-up</div>
          </div>
          <div className="card">
            <h4>Audit Trail</h4>
            <p>On-chain proofs for each billed item</p>
            <div className="tag"><span className="chip d1"></span>Proof registry</div>
          </div>
          <div className="card">
            <h4>Corporate Actions</h4>
            <p>Policy-based buybacks &amp; re-pricing</p>
            <div className="tag"><span className="chip d2"></span>OWN Network</div>
          </div>
          <div className="card">
            <h4>Dashboards</h4>
            <p>Live P&amp;L per tower, statements</p>
            <div className="tag"><span className="chip d1"></span>Investor view</div>
          </div>
        </div>
      </section>

      {/* Notes */}
      <div className="notes">
        <div className="note">
          <h5>Attestations</h5>
          <p>Only verified KPIs (uptime %, revenue) are posted as HSM-signed proofs. Raw sensor streams remain off-chain.</p>
        </div>
        <div className="note">
          <h5>Settlement Currencies</h5>
          <p>Tenants can pay in fiat/stablecoins; treasury optionally converts to <span className="code">OWN</span> for OPEX and investor distributions.</p>
        </div>
        <div className="note">
          <h5>Vault Mechanics</h5>
          <p>DistributionVault batches profits into an <span className="code">ERC-4626</span> pool; claims are pro-rata for ARVA holders.</p>
        </div>
        <div className="note">
          <h5>Policy Automation</h5>
          <p>Rules trigger credits, dunning, or corporate actions (buybacks, re-pricing) based on attested KPIs and on-chain state.</p>
        </div>
      </div>
    </div>
  );
}


