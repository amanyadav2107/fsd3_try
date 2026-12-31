import React, { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  getComplaints,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

function Complaints() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status') || 'All';

  const [complaints, setComplaints] = useState([]);
  const [rollSearch, setRollSearch] = useState(
    searchParams.get('rollNumber') || ''
  );
  const [categoryFilter, setCategoryFilter] = useState(
    searchParams.get('category') || 'All'
  );
  const [statusFilter, setStatusFilter] = useState(
    COMPLAINT_STATUSES.includes(initialStatus) ? initialStatus : 'All'
  );
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const fetchList = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getComplaints({
        rollNumber: rollSearch,
        category: categoryFilter,
        status: statusFilter,
      });
      setComplaints(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [rollSearch, categoryFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchList();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchList]);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (rollSearch.trim()) nextParams.set('rollNumber', rollSearch.trim());
    if (categoryFilter !== 'All') nextParams.set('category', categoryFilter);
    if (statusFilter !== 'All') nextParams.set('status', statusFilter);
    setSearchParams(nextParams, { replace: true });
  }, [rollSearch, categoryFilter, statusFilter, setSearchParams]);

  const handleStatusUpdate = async (id, nextStatus) => {
    setBusyId(id);
    setError('');
    setFeedback('');
    try {
      const response = await updateComplaint(id, { status: nextStatus });
      const updated = response.data;
      setComplaints((prev) => {
        const mapped = prev.map((item) => (item._id === id ? updated : item));
        if (statusFilter !== 'All') {
          return mapped.filter((item) => item.status === statusFilter);
        }
        return mapped;
      });
      setFeedback(`Status updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint? This action cannot be undone.'
    );
    if (!confirmed) return;

    setBusyId(id);
    setError('');
    setFeedback('');
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setFeedback('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setBusyId('');
    }
  };

  const handleClearFilters = () => {
    setRollSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  const hasActiveFilters =
    rollSearch.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All';

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage
            resolution progress.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="filters-bar" style={{ marginBottom: 0 }}>
          <div className="form-group">
            <label htmlFor="rollSearch" className="form-label">
              Search by Roll Number
            </label>
            <input
              id="rollSearch"
              type="search"
              className="form-control"
              placeholder="e.g., 23CSE104"
              value={rollSearch}
              onChange={(e) => setRollSearch(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoryFilter" className="form-label">
              Category
            </label>
            <select
              id="categoryFilter"
              className="form-control"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {COMPLAINT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="statusFilter" className="form-label">
              Status
            </label>
            <select
              id="statusFilter"
              className="form-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {COMPLAINT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
          >
            Reset
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <div className="alert-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={fetchList}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setFeedback('')}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="results-meta">
        <span>
          {loading
            ? 'Loading complaints...'
            : `Showing ${complaints.length} complaint${complaints.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {loading ? (
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Fetching complaints...</p>
        </div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusUpdate={handleStatusUpdate}
          onDelete={handleDelete}
          busyId={busyId}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />
      )}
    </section>
  );
}

export default Complaints;
