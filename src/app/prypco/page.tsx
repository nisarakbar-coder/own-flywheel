'use client';

import { Inter } from 'next/font/google';
import './prypco.css';

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '600', '700']
});

export default function PrypcoPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`${inter.className} prypco-page`}>
      <div className="wrap">
        <header>
          <div>
            <h1>PRYPCO – Layered Architecture</h1>
            <div className="muted">
              **Flow: Bottom → Top.** The **EVM blockchain** is at the bottom. Above it: **Standards/Compliance → APIs → SaaS apps**.
            </div>
            <div className="legend">
              <span className="chip">EVM</span>
              <span className="chip">ERC‑3643 (Real Estate)</span>
              <span className="chip">ERC‑1400 (Securities)</span>
              <span className="chip">REST APIs</span>
              <span className="chip">Node.js / TypeScript SDK</span>
            </div>
          </div>
          <div>
            <button className="btn" onClick={handlePrint}>
              Print / Save PDF
            </button>
          </div>
        </header>

        {/* TOP LAYER: SAAS APPLICATIONS (what users see) */}
        <section className="layer" aria-labelledby="l4">
          <h2 id="l4">Top Layer — SaaS Applications (What PRYPCO uses)</h2>
          <div className="grid">
            <div className="box">
              <h3>Issuer Portal</h3>
              <ul className="list">
                <li>Onboard projects & issue tokens.</li>
                <li>Manage assets, compliance & cap tables.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Investor Portal</h3>
              <ul className="list">
                <li>KYC/AML onboarding & investment flows.</li>
                <li>Custodial or non‑custodial wallets.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Secondary Market</h3>
              <ul className="list">
                <li>Centralized order book or decentralized pools.</li>
                <li>Compliance‑gated access and settlement.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Reporting & Analytics</h3>
              <ul className="list">
                <li>Real‑time explorer & compliance views.</li>
                <li>Investor statements, tax exports, audit trails.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="arrow-up" aria-hidden="true"></div>

        {/* MIDDLE: API & INTEGRATION LAYER */}
        <section className="layer" aria-labelledby="l3">
          <h2 id="l3">Middle Layer — API & Integration (REST + Node/TS SDK)</h2>
          <div className="grid">
            <div className="box">
              <h3>Issuance APIs</h3>
              <ul className="list">
                <li>Create assets, tranches; mint & distribute.</li>
                <li>Corporate actions (dividends, redemptions).</li>
              </ul>
            </div>
            <div className="box">
              <h3>Investor & Compliance</h3>
              <ul className="list">
                <li>Onboard investors, attach KYC/AML.</li>
                <li>Evaluate transfer policies, reasons for blocks.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Custody & Payments</h3>
              <ul className="list">
                <li>Vaults, allowlists, policy‑guarded transfers.</li>
                <li>Fiat on/off‑ramp connectors (optional).</li>
              </ul>
            </div>
            <div className="box">
              <h3>Market & Reporting</h3>
              <ul className="list">
                <li>Orders/listings (CEX) or pools (DEX).</li>
                <li>Cap tables, statements, audit logs.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="arrow-up" aria-hidden="true"></div>

        {/* BELOW MIDDLE: PROTOCOL STANDARDS & COMPLIANCE KERNEL */}
        <section className="layer" aria-labelledby="l2">
          <h2 id="l2">Support Layer — Standards & Compliance Kernel</h2>
          <div className="grid">
            <div className="box">
              <h3>Standards</h3>
              <ul className="list">
                <li>ERC‑3643 (regulated real estate).</li>
                <li>ERC‑1400 (securities with partitions & actions).</li>
                <li>ERC‑20 (utility/fee/payment) as needed.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Compliance Controls</h3>
              <ul className="list">
                <li>KYC/AML status tokens and investor categories.</li>
                <li>Transfer policies: whitelists, lockups, jurisdiction rules.</li>
                <li>Audit trail of policy evaluations.</li>
              </ul>
            </div>
            <div className="box">
              <h3>Custody Hooks</h3>
              <ul className="list">
                <li>Fireblocks MPC vaults (segregated / omnibus).</li>
                <li>Address allowlists & withdrawal controls.</li>
                <li>Co‑signer workflows for high‑value moves.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="arrow-up" aria-hidden="true"></div>

        {/* BOTTOM: BLOCKCHAIN BASE */}
        <section className="layer" aria-labelledby="l1">
          <h2 id="l1">Bottom Layer — Blockchain Base (OWN Network, EVM)</h2>
          <div className="grid">
            <div className="box" style={{ gridColumn: 'span 6' }}>
              <h3>Chain Traits</h3>
              <ul className="list">
                <li>EVM compatible (Solidity, common tooling).</li>
                <li>Native support for ERC‑3643 & ERC‑1400 token logic.</li>
                <li>Distributed ledger — no single point of failure.</li>
              </ul>
            </div>
            <div className="box" style={{ gridColumn: 'span 6' }}>
              <h3>Interoperability</h3>
              <span className="badge">Bridges: Ethereum</span>
              <span className="badge">Polygon</span>
              <span className="badge">BNB</span>
              <ul className="list">
                <li>Optional distribution to other EVMs for liquidity.</li>
                <li>Inbound/outbound asset movement with allowlists.</li>
              </ul>
            </div>
          </div>
        </section>

        <footer>
          © 2025 OWN / PRYPCO — Bottom → Top: EVM base → standards & compliance → APIs → SaaS apps.
        </footer>
      </div>
    </div>
  );
}



