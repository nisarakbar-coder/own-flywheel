"use client";
import React, { useCallback, useState } from 'react';
import './tao-data-flow.css';

const TaoDataFlowPage: React.FC = () => {
  const [showLines, setShowLines] = useState(true);

  const toggleLines = useCallback(() => {
    setShowLines((v) => !v);
  }, []);

  return (
    <div className="wrap card">
      <div className="header">
        <div>
          <h1>SRH Tower Data Flow</h1>
          <div className="sub">IoT → TMS → Oracle → OWN Chain → Investor Dashboard</div>
        </div>
        <div className="hdr-right">
          <span className="badge">Read‑only demo</span>
          <button onClick={toggleLines}>Toggle data lines</button>
        </div>
      </div>

      <div className="legend">
        <div className="pill"><span className="dot data"></span> Real‑time telemetry & KPIs</div>
        <div className="pill"><span className="dot sec"></span> Signed attestations / proofs</div>
        <div className="pill"><span className="dot alert"></span> SLA events & alerts</div>
        <div className="pill"><span className="dot cost"></span> Billing & OPEX</div>
      </div>

      <div className="svg-wrap">
        <svg viewBox="0 0 1200 620" role="img" aria-label="SRH IoT to Blockchain Flow">
          <defs>
            <linearGradient id="gradPanel" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#111a2a" />
              <stop offset="100%" stopColor="#0e1523" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.35" />
            </filter>
            <marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
              <path d="M0,0 L12,6 L0,12 Z" fill="#66d9ed"></path>
            </marker>
            <marker id="arrowSec" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
              <path d="M0,0 L12,6 L0,12 Z" fill="#7ef7c2"></path>
            </marker>
            <marker id="arrowWarn" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
              <path d="M0,0 L12,6 L0,12 Z" fill="#ffd166"></path>
            </marker>
          </defs>

          <g transform="translate(20,60)">
            <rect x="0" y="0" width="320" height="160" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">IoT Devices @ Tower Site</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• Power Meter (grid/DG), Battery, Fuel</text>
              <text x="16" y="78">• Uptime Probe (latency, packet loss)</text>
              <text x="16" y="98">• Door / Motion / Env. sensors</text>
              <text x="16" y="118">• GPS / Vibration (tamper)</text>
            </g>
          </g>

          <g transform="translate(380,60)">
            <rect x="0" y="0" width="220" height="160" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">Edge Gateway</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• NB‑IoT / 4G uplink</text>
              <text x="16" y="78">• MQTT / HTTP</text>
              <text x="16" y="98">• Buffer + sign telemetry</text>
            </g>
          </g>

          <g transform="translate(640,60)">
            <rect x="0" y="0" width="240" height="160" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">IoT Cloud / Telemetry</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• Stream ingest & rules</text>
              <text x="16" y="78">• Anomaly detection</text>
              <text x="16" y="98">• SLA event generation</text>
            </g>
          </g>

          <g transform="translate(920,60)">
            <rect x="0" y="0" width="260" height="160" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">Tower Management System (TMS)</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• Asset registry & tickets</text>
              <text x="16" y="78">• Billing & OPEX (ERP)</text>
              <text x="16" y="98">• Tenancy, SLA, reports</text>
            </g>
          </g>

          <g transform="translate(220,300)">
            <rect x="0" y="0" width="280" height="170" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">Oracle Attestation Service</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• Define KPIs (Uptime, Rev, EBITDA)</text>
              <text x="16" y="78">• Batch + Merkle root</text>
              <text x="16" y="98">• HSM‑signed postings</text>
              <text x="16" y="118">• Retries & monitoring</text>
            </g>
          </g>

          <g transform="translate(540,300)">
            <rect x="0" y="0" width="280" height="170" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">OWN Network (EVM)</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• ARVA token (compliant)</text>
              <text x="16" y="78">• Oracle registry & proofs</text>
              <text x="16" y="98">• Corporate actions</text>
            </g>
          </g>

          <g transform="translate(840,300)">
            <rect x="0" y="0" width="340" height="170" rx="16" fill="url(#gradPanel)" stroke="#1b2435" filter="url(#shadow)"/>
            <text x="16" y="28" fontSize="16" fill="#cfe2ff" fontWeight="700">Investor / Advisor Dashboard</text>
            <g fontSize="13" fill="#9fb0c7">
              <text x="16" y="58">• Live P&L per tower</text>
              <text x="16" y="78">• Map + Digital Twin overlay</text>
              <text x="16" y="98">• Statements & distributions</text>
            </g>
          </g>

          <g id="lines" strokeWidth="3" style={{ opacity: showLines ? 1 : 0 }}>
            <line x1="340" y1="140" x2="380" y2="140" stroke="#66d9ed" markerEnd="url(#arrow)"></line>
            <line x1="600" y1="140" x2="640" y2="140" stroke="#66d9ed" markerEnd="url(#arrow)"></line>
            <line x1="880" y1="140" x2="920" y2="140" stroke="#ffd166" markerEnd="url(#arrowWarn)"></line>

            <path d="M 1050 220 C 1050 260, 800 260, 540 260 S 270 260, 270 300" fill="none" stroke="#66d9ed" markerEnd="url(#arrow)"/>
            <line x1="500" y1="385" x2="540" y2="385" stroke="#7ef7c2" markerEnd="url(#arrowSec)"></line>
            <line x1="820" y1="385" x2="840" y2="385" stroke="#66d9ed" markerEnd="url(#arrow)"></line>
          </g>

          <g fontSize="12" fill="#9fb0c7">
            <text x="40" y="248">Telemetry (power, uptime, env)</text>
            <text x="676" y="248">SLA events (breaches, alarms)</text>
            <text x="280" y="490">Proofs: Merkle root + signature</text>
          </g>

          <g opacity="0.09">
            <text x="24" y="612" fontSize="60" fill="#ffffff">Connecting Capital to Impact</text>
          </g>
        </svg>
      </div>

      <div className="foot">
        <div className="tile">
          <h3>What changes on‑chain?</h3>
          <p>Only verified KPIs and proofs are posted (e.g., uptime %, monthly revenue, EBITDA per tower). Raw sensor firehose stays off‑chain in the TMS/IoT platform.</p>
        </div>
        <div className="tile">
          <h3>Security</h3>
          <p>Oracle posts are HSM‑signed. Contracts accept from approved signers only. Proofs hash to immutable references for audit readiness.</p>
        </div>
        <div className="tile">
          <h3>Frequency</h3>
          <p>Telemetry streams in real‑time; KPIs typically batch daily/weekly for investor dashboards and distributions.</p>
        </div>
        <div className="tile">
          <h3>Corporate Actions</h3>
          <p>With transparent KPIs, issuers can automate distributions, buybacks, or re‑pricing using policy rules on OWN Network.</p>
        </div>
      </div>
    </div>
  );
};

export default TaoDataFlowPage;


