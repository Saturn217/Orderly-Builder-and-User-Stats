// App.jsx
import React, { useState } from 'react';
import OmnivaultSection from './components/OmnivaultSection';
import StakingSection from './components/StakingSection';
import './App.css';

function App() {
  const [address, setAddress] = useState('');
  const [submittedAddress, setSubmittedAddress] = useState('');
  const [activeTab, setActiveTab] = useState('vault');
  const [loading, setLoading] = useState(false);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setLoading(true);
    setSubmittedAddress(address.trim());
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Orderly User Stats</h1>
        <p>On-chain analytics for Orderly Network</p>
      </header>

      {/* Address Input Form */}
      <div className="address-form">
        <form onSubmit={handleAddressSubmit}>
          <input
            type="text"
            placeholder="Enter wallet address (0x...)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="address-input"
            spellCheck={false}
          />
          <button type="submit" disabled={!address.trim()}>
            View Dashboard
          </button>
        </form>
      </div>

      {submittedAddress && (
        <>
          {/* Tab Navigation */}
          <div className="tabs">
            <button
              className={activeTab === 'vault' ? 'active' : ''}
              onClick={() => setActiveTab('vault')}
            >
              🏦 Omnivault
            </button>
            <button
              className={activeTab === 'staking' ? 'active' : ''}
              onClick={() => setActiveTab('staking')}
            >
              ⚡ Staking
            </button>
          </div>

          {/* Content Sections */}
          <div className="content">
            {activeTab === 'vault' && (
              <OmnivaultSection address={submittedAddress} loading={loading} />
            )}
            {activeTab === 'staking' && (
              <StakingSection address={submittedAddress} loading={loading} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
