import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setError('');
    setSubmittedComplaint(null);

    try {
      const response = await createComplaint(payload);
      setSubmittedComplaint(response.data || response);
      return true;
    } catch (err) {
      setError(
        err.message || 'Failed to submit complaint. Please try again.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submit a Facility Complaint</h1>
          <p className="page-subtitle">
            Report an issue with any campus facility so maintenance can resolve
            it quickly.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error form-card" role="alert">
          <span>{error}</span>
        </div>
      )}

      {submittedComplaint && (
        <div className="alert alert-success form-card" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Recorded for{' '}
            {submittedComplaint.studentName} ({submittedComplaint.rollNumber})
            with status <strong>{submittedComplaint.status}</strong>.
          </div>
          <div className="alert-actions">
            {submittedComplaint._id && (
              <Link
                to={`/complaints/${submittedComplaint._id}`}
                className="btn btn-success btn-sm"
              >
                View Details
              </Link>
            )}
          </div>
        </div>
      )}

      <ComplaintForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
    </section>
  );
}

export default SubmitComplaint;
