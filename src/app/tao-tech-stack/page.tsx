'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Inter } from 'next/font/google';
import './tao-tech-stack.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '600', '800'] });

const TechStackPage: React.FC = () => {
  const prefersCompactInitially = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 640;
  }, []);

  const [showDetails, setShowDetails] = useState(!prefersCompactInitially);

  useEffect(() => {
    // Sync once on mount for SSR hydration safety if window width check changes
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) setShowDetails(false);
    }
  }, []);

  const toggleDetails = useCallback(() => setShowDetails((v) => !v), []);

  return (
    <div className={`${inter.className} tao-tech`}> 
      <div className="wrap">
        <div className="header">
          <div>
            <h1>SRH Technology Stack (Visual Overview)</h1>
            <div className="sub">From IoT edge to blockchain & apps — a simple, layered picture</div>
          </div>
          <div className="controls">
            <button onClick={toggleDetails}>Toggle compact / detailed</button>
          </div>
        </div>

        <div className="grid">
          {/* 1) Device, Edge & IoT Ingest */}
          <div className="card">
            <h2>1) Device, Edge & IoT Ingest</h2>
            <span className="pill">Ubuntu Core</span>
            <span className="pill">BalenaOS</span>
            <span className="pill">MQTT</span>
            <span className="pill">HTTPS</span>
            <span className="pill">Modbus</span>
            <span className="pill">SNMP</span>
            <span className="pill">EMQX / Mosquitto</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Edge gateway with secure OS; device fleet mgmt (AWS IoT DM / EMQX Fleet)</li>
              <li>Data signing at edge (TPM/ATECC608, JWS)</li>
              <li>Telemetry topics per tower, buffered and retried</li>
            </ul>
          </div>

          {/* 2) Tower Management System (TMS) */}
          <div className="card">
            <h2>2) Tower Management System (TMS)</h2>
            <span className="pill">Node.js (NestJS)</span>
            <span className="pill">TypeScript</span>
            <span className="pill">GraphQL + REST</span>
            <span className="pill">Keycloak / ORY</span>
            <span className="pill">PostgreSQL</span>
            <span className="pill">OpenSearch</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Assets, tickets, SLAs, billing</li>
              <li>Timeseries KPIs (TimescaleDB optional)</li>
              <li>Workflows (Temporal/Zeebe) for maker–checker</li>
            </ul>
          </div>

          {/* 3) Data Platform */}
          <div className="card">
            <h2>3) Data Platform</h2>
            <span className="pill">Kafka / SQS</span>
            <span className="pill">Airflow</span>
            <span className="pill">dbt</span>
            <span className="pill">BigQuery / Snowflake</span>
            <span className="pill">Debezium</span>
            <span className="pill">Metabase / Looker</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>ETL/ELT pipelines (batch + streams)</li>
              <li>Warehouse for board‑grade analytics</li>
              <li>CDC from ERP/Billing (Debezium + Kafka Connect)</li>
            </ul>
          </div>

          {/* 4) Oracle & Proofs */}
          <div className="card">
            <h2>4) Oracle & Proof Layer</h2>
            <span className="pill">Python / Go jobs</span>
            <span className="pill">Merkle (keccak256)</span>
            <span className="pill">S3 / IPFS</span>
            <span className="pill">AWS KMS / CloudHSM</span>
            <span className="pill">Hardhat / Foundry</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Deterministic KPI calculators</li>
              <li>HSM‑signed attestations with retries/DLQ</li>
              <li>On‑chain OracleRegistry posts + verifiers</li>
            </ul>
          </div>

          {/* 5) Blockchain & Contracts */}
          <div className="card">
            <h2>5) Blockchain & Smart Contracts</h2>
            <span className="pill">OWN Network (EVM)</span>
            <span className="pill">ERC‑3643 / 1400</span>
            <span className="pill">ERC‑4626</span>
            <span className="pill">UUPS + Timelock</span>
            <span className="pill">The Graph</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>ARVA security tokens with transfer rules</li>
              <li>Distribution vaults for yield payouts</li>
              <li>Subgraphs for dashboards & audit trails</li>
            </ul>
          </div>

          {/* 6) Identity, Compliance, Legal */}
          <div className="card">
            <h2>6) Identity, Compliance & Legal</h2>
            <span className="pill">Sumsub / Trulioo</span>
            <span className="pill">OPA / Cerbos</span>
            <span className="pill">DID‑JWT (opt.)</span>
            <span className="pill">Doc Hashing</span>
            <span className="pill">WORM Storage</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>KYC/KYB, sanctions/PEP checks</li>
              <li>Policy rules: limits, jurisdictions, suitability</li>
              <li>DocuSign/Adobe Sign → on‑chain anchors</li>
            </ul>
          </div>

          {/* 7) Wallets, Custody, Payments */}
          <div className="card">
            <h2>7) Wallets, Custody & Payments</h2>
            <span className="pill">Fireblocks / Copper (MPC)</span>
            <span className="pill">WalletConnect v2</span>
            <span className="pill">Ledger / Trezor</span>
            <span className="pill">Circle / Transak</span>
            <span className="pill">Gnosis Safe</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Institutional custody with policies</li>
              <li>On/Off‑ramp, local bank rails</li>
              <li>Treasury ops with multisig & limits</li>
            </ul>
          </div>

          {/* 8) Web & Mobile Apps */}
          <div className="card">
            <h2>8) Web & Mobile Apps</h2>
            <span className="pill">Next.js (React)</span>
            <span className="pill">TypeScript</span>
            <span className="pill">Tailwind</span>
            <span className="pill">Mapbox / Deck.gl</span>
            <span className="pill">Recharts / ECharts</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Investor/Advisor/Issuer portals</li>
              <li>Map & Digital Twin overlays</li>
              <li>React Native for mobile (shared GraphQL)</li>
            </ul>
          </div>

          {/* 9) DevOps, Security & Observability */}
          <div className="card">
            <h2>9) DevOps, Security & Observability</h2>
            <span className="pill">AWS EKS/ECS</span>
            <span className="pill">Terraform</span>
            <span className="pill">GitHub Actions</span>
            <span className="pill">OpenTelemetry</span>
            <span className="pill">Prometheus / Grafana</span>
            <ul className="list details" style={{ display: showDetails ? 'block' : 'none' }}>
              <li>Blue‑Green/Canary deploys</li>
              <li>WAF + mTLS + CSP/HSTS</li>
              <li>Backups, PITR, DR plans</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackPage;


