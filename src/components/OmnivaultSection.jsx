// OmnivaultSection.jsx
import React, { useState, useEffect } from 'react';

function OmnivaultSection({ address, loading: parentLoading }) {
  const [transactions, setTransactions] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchTransactions = async (page = 1) => {
    if (!address) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.orderly.org/v1/account_sv_transaction_history?address=${address}&page=${page}&size=25`
      );
      const data = await response.json();

      if (data.success) {
        setTransactions(data.data.rows);
        setMeta(data.data.meta);
      } else {
        setError('Failed to fetch transactions');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (address) {
      fetchTransactions(currentPage);
    }
  }, [address, parentLoading]);

  if (!address) return null;

  const totalPages = meta ? Math.ceil(meta.total / meta.records_per_page) : 1;

  return (
    <div className="section">
      <h2>🏦 Omnivault Transaction History</h2>
      <p className="address-badge">{address}</p>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loader">
          <div className="spinner" />
          Loading transactions…
        </div>
      ) : (
        <>
          {transactions.length === 0 ? (
            <div className="no-data">No transactions found for this address</div>
          ) : (
            <>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Amount</th>
                      <th>Asset</th>
                      <th>Shares</th>
                      <th>Vault ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, idx) => (
                      <tr key={idx}>
                        <td>{new Date(tx.created_time).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge type-${tx.type}`}>{tx.type}</span>
                        </td>
                        <td>
                          <span className={`badge status-${tx.status}`}>{tx.status}</span>
                        </td>
                        <td className={tx.amount_change > 0 ? 'positive' : 'negative'}>
                          {tx.amount_change > 0 ? '+' : ''}{tx.amount_change}
                        </td>
                        <td>{tx.asset}</td>
                        <td>{tx.shares_change}</td>
                        <td className="vault-id">{tx.vault_id}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {meta && totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => {
                      const p = currentPage - 1;
                      setCurrentPage(p);
                      fetchTransactions(p);
                    }}
                    disabled={currentPage === 1}
                  >
                    ← Previous
                  </button>
                  <span>Page {meta.current_page} of {totalPages}</span>
                  <button
                    onClick={() => {
                      const p = currentPage + 1;
                      setCurrentPage(p);
                      fetchTransactions(p);
                    }}
                    disabled={currentPage * meta.records_per_page >= meta.total}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default OmnivaultSection;
