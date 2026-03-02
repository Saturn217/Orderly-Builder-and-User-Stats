// StakingSection.js
import React, { useState, useEffect } from 'react';

function StakingSection({ address, loading: parentLoading }) {
  const [balance, setBalance] = useState(null);
  const [unstakeDetails, setUnstakeDetails] = useState(null);
  const [overview, setOverview] = useState(null);
  const [vestingList, setVestingList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllStakingData = async () => {
    if (!address) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetch all endpoints in parallel with address parameter
      const [balanceRes, unstakeRes, overviewRes, vestingRes] = await Promise.all([
        fetch(`https://api.orderly.org/v1/staking/balance?address=${address}`),
        fetch(`https://api.orderly.org/v1/staking/unstake_details?address=${address}`),
        fetch(`https://api.orderly.org/v1/staking/overview?address=${address}`),
        fetch(`https://api.orderly.org/v1/staking/esorder/vesting_list?address=${address}`)
      ]);

      const balanceData = await balanceRes.json();
      const unstakeData = await unstakeRes.json();
      const overviewData = await overviewRes.json();
      const vestingData = await vestingRes.json();

      if (balanceData.success) setBalance(balanceData.data);
      if (unstakeData.success) setUnstakeDetails(unstakeData.data);
      if (overviewData.success) setOverview(overviewData.data);
      if (vestingData.success) setVestingList(vestingData.data.rows || []);
      
    } catch (err) {
      setError('Failed to fetch staking data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (address) {
      fetchAllStakingData();
    }
  }, [address, parentLoading]);

  if (!address) return null;

  return (
    <div className="section">
      <h2>⚡ Staking Dashboard</h2>
      <p className="address-badge">Address: {address}</p>
      
      {error && <div className="error">{error}</div>}
      
      {loading ? (
        <div className="loader">Loading staking data...</div>
      ) : (
        <div className="staking-grid">
          {/* Balance Card */}
          {balance && (
            <div className="card">
              <h3>💰 Staked Balance</h3>
              <div className="stat">
                <span>Total Staked:</span>
                <strong>{balance.total_staked_balance.toLocaleString()} USDC</strong>
              </div>
              <div className="stat">
                <span>ORDER Staked:</span>
                <strong>{balance.total_staked_order.toLocaleString()} ORDER</strong>
              </div>
              <div className="stat">
                <span>esORDER Staked:</span>
                <strong>{balance.total_staked_esorder.toLocaleString()} esORDER</strong>
              </div>
            </div>
          )}

          {/* Unstaking Details Card */}
          {unstakeDetails && (
            <div className="card">
              <h3>⏳ Unstaking Details</h3>
              <div className="stat">
                <span>Total Unstaking:</span>
                <strong>{unstakeDetails.total_unstake_order} ORDER</strong>
              </div>
              {unstakeDetails.unstaked_end_time && (
                <div className="stat">
                  <span>Unstake Ends:</span>
                  <strong>
                    {new Date(unstakeDetails.unstaked_end_time).toLocaleDateString()}
                  </strong>
                </div>
              )}
            </div>
          )}

          {/* Vesting List */}
          {vestingList.length > 0 && (
            <div className="card full-width">
              <h3>📅 Vesting Schedule</h3>
              <table>
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {vestingList.map((vest) => (
                    <tr key={vest.vest_request_id}>
                      <td>#{vest.vest_request_id}</td>
                      <td>{new Date(vest.vest_start_time).toLocaleDateString()}</td>
                      <td>{new Date(vest.vest_end_time).toLocaleDateString()}</td>
                      <td>{vest.total_vest_amount.toLocaleString()}</td>
                      <td>
                        <span className={`badge status-${vest.status}`}>
                          {vest.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Overview Chart Section */}
          {overview && overview.rows && overview.rows.length > 0 && (
            <div className="card full-width">
              <h3>📈 Staking Overview</h3>
              <p className="total-stake">
                Total Network Stake: ${overview.total_stake.toLocaleString()}
              </p>
              <div className="chart-container">
                {/* You can add a chart library here (Recharts, Chart.js, etc.) */}
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>USD Reward</th>
                      <th>Total Staked (USD)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {overview.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.date}</td>
                        <td className="positive">+${row.usd_reward.toLocaleString()}</td>
                        <td>${row.total_staked_usd.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StakingSection