import React from 'react';

const STATUS_CLASS_MAP = {
  Pending: 'status-pending',
  'In Progress': 'status-in-progress',
  Resolved: 'status-resolved',
};

function StatusBadge({ status }) {
  const statusClass = STATUS_CLASS_MAP[status] || 'status-pending';

  return (
    <span className={`status-badge ${statusClass}`}>
      <span className="status-dot" aria-hidden="true" />
      {status || 'Pending'}
    </span>
  );
}

export default StatusBadge;
