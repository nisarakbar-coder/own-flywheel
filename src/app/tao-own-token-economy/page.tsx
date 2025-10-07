export const metadata = {
  title: "OWN Token Economy — Linear Flow",
};

export default function Page() {
  return (
    <div
      style={{
        margin: 0,
        fontFamily: "Inter, system-ui, Segoe UI, Roboto",
        background: "#0b0f16",
        color: "#eaf1ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <svg
        viewBox="0 0 1550 420"
        role="img"
        aria-label="OWN token economy linear flow"
        style={{ width: "95%", maxWidth: 1300 }}
      >
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 Z" fill="#7ef7c2" />
          </marker>
        </defs>

        {/* Scoped SVG styles */}
        <style>{`
          .node{fill:#0f1624;stroke:#1b2435;stroke-width:1;rx:16;ry:16;}
          text{font-family:Inter,system-ui;font-size:13px;fill:#9fb0c7}
          .label{fill:#d9e6ff;font-size:15px;font-weight:700}
          .arrow{stroke:#7ef7c2;stroke-width:3;fill:none;marker-end:url(#arrowhead)}
          .hint{fill:#9fb0c7;font-size:12px}
        `}</style>

        {/* LINEAR NODES */}
        {/* Tenants */}
        <g transform="translate(100,200)">
          <rect className="node" width="200" height="90" x="-100" y="-45" />
          <text className="label" textAnchor="middle" y="-12">Tenants</text>
          <text textAnchor="middle" y="12">Jazz, Zong, etc.</text>
          <text textAnchor="middle" y="32">Rent &amp; fees (OWN)</text>
        </g>

        {/* Treasury */}
        <g transform="translate(360,200)">
          <rect className="node" width="200" height="90" x="-100" y="-45" />
          <text className="label" textAnchor="middle" y="-12">Treasury</text>
          <text textAnchor="middle" y="12">Budgeting / OPEX</text>
          <text textAnchor="middle" y="32">Allocates inflows</text>
        </g>

        {/* Operations */}
        <g transform="translate(620,200)">
          <rect className="node" width="200" height="90" x="-100" y="-45" />
          <text className="label" textAnchor="middle" y="-12">Operations</text>
          <text textAnchor="middle" y="12">Vendors / Maintenance</text>
          <text textAnchor="middle" y="32">Operations spend (OWN)</text>
        </g>

        {/* DistributionVault */}
        <g transform="translate(880,200)">
          <rect className="node" width="240" height="90" x="-120" y="-45" />
          <text className="label" textAnchor="middle" y="-12">DistributionVault</text>
          <text textAnchor="middle" y="12">Profits → payouts</text>
          <text textAnchor="middle" y="32">ERC‑4626 pool</text>
        </g>

        {/* Investors */}
        <g transform="translate(1160,200)">
          <rect className="node" width="220" height="90" x="-110" y="-45" />
          <text className="label" textAnchor="middle" y="-12">Investors</text>
          <text textAnchor="middle" y="12">ARVA holders</text>
          <text textAnchor="middle" y="32">Receive yield in OWN</text>
        </g>

        {/* Exchange */}
        <g transform="translate(1410,200)">
          <rect className="node" width="220" height="90" x="-110" y="-45" />
          <text className="label" textAnchor="middle" y="-12">Exchange</text>
          <text textAnchor="middle" y="12">Swap OWN ↔ Fiat/Stables</text>
          <text textAnchor="middle" y="32">Liquidity / swaps</text>
        </g>

        {/* ARROWS */}
        <path className="arrow" d="M 200,200 L 260,200" />
        <path className="arrow" d="M 460,200 L 520,200" />
        <path className="arrow" d="M 720,200 L 760,200" />
        <path className="arrow" d="M 1000,200 L 1050,200" />
        <path className="arrow" d="M 1270,200 L 1300,200" />

        {/* FOOTER CAPTION */}
        <text x="775" y="380" textAnchor="middle" fill="#9fb0c7" fontSize="14">
          Linear flow: Tenants → Treasury → Operations → DistributionVault → Investors → Exchange
        </text>
      </svg>
    </div>
  );
}


