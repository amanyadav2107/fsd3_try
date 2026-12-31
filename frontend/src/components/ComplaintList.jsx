import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

function ComplaintList({
  complaints,
  onStatusUpdate,
  onDelete,
  busyId,
  hasActiveFilters,
  onClearFilters,
}) {
  if (complaints.length === 0) {
    return (
      <div className="card state-box">
        <h3 className="state-title">No complaints found</h3>
        <p className="state-text">
          {hasActiveFilters
            ? 'No complaints match your current search or filters. Try adjusting or clearing them.'
            : 'There are no facility complaints submitted yet.'}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        ) : (
          <Link to="/submit" className="btn btn-primary">
            Submit First Complaint
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="card card-flush">
      <div className="table-wrapper">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isBusy = busyId === complaint._id;
              return (
                <tr key={complaint._id}>
                  <td>
                    <div className="student-cell">
                      <span className="student-name">
                        {complaint.studentName}
                      </span>
                      <span className="student-roll">
                        {complaint.rollNumber}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="category-chip">{complaint.category}</span>
                  </td>
                  <td className="location-cell">{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td>{formatDate(complaint.createdAt)}</td>
                  <td>
                    <div className="row-actions">
                      <Link
                        to={`/complaints/${complaint._id}`}
                        className="btn btn-secondary btn-sm"
                      >
                        Details
                      </Link>
                      {complaint.status !== 'In Progress' && (
                        <button
                          type="button"
                          className="btn btn-progress btn-sm"
                          disabled={isBusy}
                          onClick={() =>
                            onStatusUpdate(complaint._id, 'In Progress')
                          }
                        >
                          In Progress
                        </button>
                      )}
                      {complaint.status !== 'Resolved' && (
                        <button
                          type="button"
                          className="btn btn-success btn-sm"
                          disabled={isBusy}
                          onClick={() =>
                            onStatusUpdate(complaint._id, 'Resolved')
                          }
                        >
                          Resolve
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        disabled={isBusy}
                        onClick={() => onDelete(complaint._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
