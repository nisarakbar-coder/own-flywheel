import React from 'react';
import './benji-ecosystem.css';

const BenjiEcosystem = () => {
  return (
    <div className="ecosystem-container">
      <div className="ecosystem-header">
        <h1>Benji Token Ecosystem</h1>
        <p>Visual representation of the token ecosystem components and flows</p>
      </div>

      <div className="ecosystem-grid">
        {/* Top Row - Governance and Core Infrastructure */}
        <div className="ecosystem-row top-row">
          <div className="component-box governance">
            <h3>Multisig Governance</h3>
            <p>Weighted Signers</p>
            <p>Admin Operations</p>
          </div>
          
          <div className="component-box upgradeability">
            <h3>Upgradeability</h3>
            <p>ERC1967</p>
            <p>ProxyAdmin</p>
            <p>Secure Upgrades</p>
          </div>
        </div>

        {/* Middle Row - Core Components */}
        <div className="ecosystem-row middle-row">
          <div className="component-box investor">
            <h3>Investor</h3>
            <p>KYC / Identity</p>
            <p>Subscribes / Redeems</p>
          </div>

          <div className="component-box wallet">
            <h3>Wallet</h3>
            <p>Custody</p>
            <p>MPC</p>
            <p>Signs Transactions</p>
          </div>

          <div className="component-box validation">
            <h3>Intent Validation</h3>
            <p>Policy & Compliance</p>
            <p>Replay Protection</p>
          </div>
        </div>

        {/* Bottom Row - Token and Registry Components */}
        <div className="ecosystem-row bottom-row">
          <div className="component-box fund-token">
            <h3>Fund Token</h3>
            <p>ERC-20</p>
            <p>Balances & Transfers</p>
          </div>

          <div className="component-box transfer-agent">
            <h3>Transfer Agent</h3>
            <p>Mint / Burn</p>
            <p>Cap Table Restrictions</p>
          </div>
        </div>

        {/* Registry Row */}
        <div className="ecosystem-row registry-row">
          <div className="component-box registries">
            <h3>Registries</h3>
            <p>Module Registry</p>
            <p>Token Registry</p>
          </div>
        </div>
      </div>

      {/* Arrows and Flows */}
      <div className="arrows-container">
        {/* Transaction Flow (Blue) */}
        <div className="arrow transaction-flow investor-to-wallet">
          <div className="arrow-line blue"></div>
          <div className="arrow-head blue"></div>
        </div>
        
        <div className="arrow transaction-flow wallet-to-validation">
          <div className="arrow-line blue"></div>
          <div className="arrow-head blue"></div>
        </div>
        
        <div className="arrow transaction-flow validation-to-token">
          <div className="arrow-line blue"></div>
          <div className="arrow-head blue"></div>
        </div>
        
        <div className="arrow transaction-flow token-to-agent">
          <div className="arrow-line blue"></div>
          <div className="arrow-head blue"></div>
        </div>

        {/* Registry Lookups (Yellow) */}
        <div className="arrow registry-flow token-to-registries">
          <div className="arrow-line yellow"></div>
          <div className="arrow-head yellow"></div>
        </div>
        
        <div className="arrow registry-flow registries-to-token">
          <div className="arrow-line yellow"></div>
          <div className="arrow-head yellow"></div>
        </div>

        {/* Governance Flow (Green) */}
        <div className="arrow governance-flow governance-to-agent">
          <div className="arrow-line green"></div>
          <div className="arrow-head green"></div>
        </div>
        
        <div className="arrow governance-flow governance-to-upgradeability">
          <div className="arrow-line green"></div>
          <div className="arrow-head green"></div>
        </div>
        
        <div className="arrow governance-flow governance-to-registries">
          <div className="arrow-line green"></div>
          <div className="arrow-head green"></div>
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        <h3>Flow Legend</h3>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color blue"></div>
            <span>Transaction Flow</span>
          </div>
          <div className="legend-item">
            <div className="legend-color yellow"></div>
            <span>Registry Lookups</span>
          </div>
          <div className="legend-item">
            <div className="legend-color green"></div>
            <span>Governance Flow</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenjiEcosystem;


