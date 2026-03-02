// App.jsx
import React, { useState } from 'react';
import OmnivaultSection from './components/OmnivaultSection';  // Note the path!
import StakingSection from './components/StakingSection';      // Note the path!
import './App.css';

function App() {
  const [address, setAddress] = useState('');
  const [activeTab, setActiveTab] = useState('vault');
  const [loading, setLoading] = useState(false);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div className="App">
      <h1>🔍 Orderly Network Explorer</h1>
      
      {/* Address Input Form */}
      <div className="address-form">
        <form onSubmit={handleAddressSubmit}>
          <input
            type="text"
            placeholder="Enter wallet address (0x...)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="address-input"
          />
          <button type="submit" disabled={!address}>
            View Dashboard
          </button>
        </form>
      </div>

      {address && (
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
              <OmnivaultSection address={address} loading={loading} />
            )}
            {activeTab === 'staking' && (
              <StakingSection address={address} loading={loading} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;  // DON'T FORGET THIS!