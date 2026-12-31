import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

const EMPTY_STATS = {
  total: 0,
  pending: 0,
  inProgress: 0,
  resolved: 0,
};

function Dashboard() {
  const [stats, setStats] = useState(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Unable to fetch dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const getPercentage = (count) => {
    if (!stats.total) return 0;
    return Math.round((count / stats.total) * 100);
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Facility Complaint Dashboard</h1>
          <p className="page-subtitle">
            Live overview of campus facility complaints and resolution status.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadStats}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <div className="alert-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={loadStats}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {loading && !error ? (
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading dashboard statistics...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Total Complaints</span>
                <span className="stat-icon total" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                    <rect x="9" y="3" width="6" height="4" rx="1" />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-meta">All recorded facility issues</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Pending</span>
                <span className="stat-icon pending" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-meta">
                {getPercentage(stats.pending)}% awaiting review
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">In Progress</span>
                <span className="stat-icon progress" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 12a9 9 0 11-6.22-8.56" />
                    <path d="M21 3v6h-6" />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.inProgress}</div>
              <div className="stat-meta">
                {getPercentage(stats.inProgress)}% actively being fixed
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Resolved</span>
                <span className="stat-icon resolved" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.resolved}</div>
              <div className="stat-meta">
                {getPercentage(stats.resolved)}% completed issues
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <h2 className="section-title">Status Breakdown</h2>
              <div className="breakdown-list">
                <div className="breakdown-row">
                  <div className="breakdown-header">
                    <span>Pending</span>
                    <strong>
                      {stats.pending} ({getPercentage(stats.pending)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill pending"
                      style={{ width: `${getPercentage(stats.pending)}%` }}
                    />
                  </div>
                </div>

                <div className="breakdown-row">
                  <div className="breakdown-header">
                    <span>In Progress</span>
                    <strong>
                      {stats.inProgress} ({getPercentage(stats.inProgress)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill progress"
                      style={{ width: `${getPercentage(stats.inProgress)}%` }}
                    />
                  </div>
                </div>

                <div className="breakdown-row">
                  <div className="breakdown-header">
                    <span>Resolved</span>
                    <strong>
                      {stats.resolved} ({getPercentage(stats.resolved)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill resolved"
                      style={{ width: `${getPercentage(stats.resolved)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="section-title">Quick Actions</h2>
              <div className="quick-actions">
                <Link to="/submit" className="quick-action-item">
                  <div>
                    <div className="quick-action-title">
                      Submit a New Complaint
                    </div>
                    <div className="quick-action-desc">
                      Report classroom, lab, library, Wi-Fi, or utility issues.
                    </div>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link to="/complaints" className="quick-action-item">
                  <div>
                    <div className="quick-action-title">
                      View & Manage All Complaints
                    </div>
                    <div className="quick-action-desc">
                      Search by roll number, filter, update status, or delete.
                    </div>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  to="/complaints?status=Pending"
                  className="quick-action-item"
                >
                  <div>
                    <div className="quick-action-title">
                      Review Pending Queue
                    </div>
                    <div className="quick-action-desc">
                      Jump directly to complaints awaiting action.
                    </div>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
