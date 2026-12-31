import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  COMPLAINT_STATUSES,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

const formatDateTime = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getStatusButtonClass = (status, currentStatus) => {
  if (status === currentStatus) return 'btn btn-primary';
  if (status === 'Pending') return 'btn btn-pending';
  if (status === 'In Progress') return 'btn btn-progress';
  return 'btn btn-success';
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadComplaint = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getComplaintById(id);
      setComplaint(response.data || response);
    } catch (err) {
      setError(err.message || 'Unable to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  const handleStatusChange = async (nextStatus) => {
    if (!complaint || complaint.status === nextStatus) return;

    setUpdating(true);
    setError('');
    setFeedback('');
    try {
      const response = await updateComplaint(id, { status: nextStatus });
      setComplaint(response.data || response);
      setFeedback(`Complaint status updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this complaint?'
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  return (
    <section>
      <Link to="/complaints" className="back-link">
        ← Back to All Complaints
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Complaint Details</h1>
          <p className="page-subtitle">
            View complete submission information and manage complaint status.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          {!complaint && (
            <div className="alert-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={loadComplaint}
              >
                Retry
              </button>
            </div>
          )}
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

      {loading ? (
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading complaint details...</p>
        </div>
      ) : !complaint ? (
        <div className="card state-box">
          <h3 className="state-title">Complaint not available</h3>
          <p className="state-text">
            The complaint could not be found or the ID may be invalid.
          </p>
          <Link to="/complaints" className="btn btn-primary">
            Return to All Complaints
          </Link>
        </div>
      ) : (
        <div className="details-grid">
          <div className="card">
            <div className="detail-header">
              <div>
                <div className="detail-field-label">Complaint ID</div>
                <div className="detail-id">{complaint._id}</div>
              </div>
              <StatusBadge status={complaint.status} />
            </div>

            <div className="detail-fields">
              <div>
                <div className="detail-field-label">Student Name</div>
                <div className="detail-field-value">{complaint.studentName}</div>
              </div>

              <div>
                <div className="detail-field-label">Roll Number</div>
                <div className="detail-field-value">{complaint.rollNumber}</div>
              </div>

              <div>
                <div className="detail-field-label">Email Address</div>
                <div className="detail-field-value">
                  <a
                    href={`mailto:${complaint.email}`}
                    style={{ color: 'var(--primary)' }}
                  >
                    {complaint.email}
                  </a>
                </div>
              </div>

              <div>
                <div className="detail-field-label">Category</div>
                <div className="detail-field-value">
                  <span className="category-chip">{complaint.category}</span>
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <div className="detail-field-label">Location</div>
                <div className="detail-field-value">{complaint.location}</div>
              </div>
            </div>

            <div className="detail-description">
              <div className="detail-field-label">Issue Description</div>
              <p className="description-box">{complaint.description}</p>
            </div>
          </div>

          <aside className="card">
            <h2 className="section-title">Manage Complaint</h2>
            <p className="field-hint" style={{ marginTop: 0 }}>
              Update the current resolution stage for this complaint.
            </p>

            <div className="status-control-group">
              {COMPLAINT_STATUSES.map((statusOption) => {
                const isCurrent = complaint.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={getStatusButtonClass(
                      statusOption,
                      complaint.status
                    )}
                    disabled={updating || deleting || isCurrent}
                    onClick={() => handleStatusChange(statusOption)}
                  >
                    {isCurrent
                      ? `Current: ${statusOption}`
                      : `Mark as ${statusOption}`}
                  </button>
                );
              })}
            </div>

            <div className="timestamp-list">
              <div>
                <div className="detail-field-label">Submitted At</div>
                <div className="detail-field-value">
                  {formatDateTime(complaint.createdAt)}
                </div>
              </div>
              <div>
                <div className="detail-field-label">Last Updated</div>
                <div className="detail-field-value">
                  {formatDateTime(complaint.updatedAt)}
                </div>
              </div>
            </div>

            <div className="danger-zone">
              <div className="detail-field-label" style={{ marginBottom: '0.5rem' }}>
                Danger Zone
              </div>
              <button
                type="button"
                className="btn btn-danger-solid"
                style={{ width: '100%' }}
                disabled={deleting || updating}
                onClick={handleDelete}
              >
                {deleting ? 'Deleting...' : 'Delete Complaint'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ComplaintDetails;
