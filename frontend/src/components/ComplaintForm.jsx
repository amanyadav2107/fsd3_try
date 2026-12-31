import React, { useState } from 'react';
import { COMPLAINT_CATEGORIES } from '../services/complaint.service';

const INITIAL_VALUES = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: '',
  location: '',
  description: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const nextErrors = {};

    if (!values.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    } else if (values.studentName.trim().length < 2) {
      nextErrors.studentName = 'Student name must be at least 2 characters.';
    }

    if (!values.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll number is required.';
    } else if (values.rollNumber.trim().length < 2) {
      nextErrors.rollNumber = 'Roll number must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!values.category) {
      nextErrors.category = 'Please select a complaint category.';
    } else if (!COMPLAINT_CATEGORIES.includes(values.category)) {
      nextErrors.category = 'Selected category is invalid.';
    }

    if (!values.location.trim()) {
      nextErrors.location = 'Location is required (e.g., Block A, Room 204).';
    } else if (values.location.trim().length < 2) {
      nextErrors.location = 'Location must be at least 2 characters.';
    }

    if (!values.description.trim()) {
      nextErrors.description = 'Please describe the issue.';
    } else if (values.description.trim().length < 5) {
      nextErrors.description = 'Description must be at least 5 characters.';
    } else if (values.description.trim().length > 2000) {
      nextErrors.description = 'Description cannot exceed 2000 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_VALUES);
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded) {
      setFormData(INITIAL_VALUES);
      setErrors({});
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name<span className="required-mark">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className={`form-control ${errors.studentName ? 'is-invalid' : ''}`}
            placeholder="e.g., Rahul Sharma"
            value={formData.studentName}
            onChange={handleChange}
            maxLength={100}
            disabled={isSubmitting}
          />
          {errors.studentName && (
            <span className="field-error">{errors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number<span className="required-mark">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className={`form-control ${errors.rollNumber ? 'is-invalid' : ''}`}
            placeholder="e.g., 23CSE104"
            value={formData.rollNumber}
            onChange={handleChange}
            maxLength={50}
            disabled={isSubmitting}
          />
          {errors.rollNumber && (
            <span className="field-error">{errors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address<span className="required-mark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            placeholder="e.g., rahul.sharma@college.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Facility Category<span className="required-mark">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'is-invalid' : ''}`}
            value={formData.category}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select a category</option>
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="location" className="form-label">
            Location<span className="required-mark">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-control ${errors.location ? 'is-invalid' : ''}`}
            placeholder="e.g., Academic Block B, 2nd Floor, Lab 203"
            value={formData.location}
            onChange={handleChange}
            maxLength={150}
            disabled={isSubmitting}
          />
          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="description" className="form-label">
            Description<span className="required-mark">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            placeholder="Provide clear details about the issue, when it started, and any relevant equipment numbers."
            value={formData.description}
            onChange={handleChange}
            maxLength={2000}
            disabled={isSubmitting}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            {errors.description ? (
              <span className="field-error">{errors.description}</span>
            ) : (
              <span className="field-hint">
                Initial complaint status will automatically be set to Pending.
              </span>
            )}
            <span className="field-hint">
              {formData.description.length}/2000
            </span>
          </div>
        </div>
      </div>

      <div className="form-footer">
        <span className="form-note">
          Fields marked with <span className="required-mark">*</span> are
          required.
        </span>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default ComplaintForm;
