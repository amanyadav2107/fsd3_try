const mongoose = require('mongoose');
const {
  Complaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} = require('../models/Complaint');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    // Force initial status to Pending for all new complaints
    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: complaint,
    });
  } catch (error) {
    return next(error);
  }
};

// GET /api/complaints
const getComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (typeof rollNumber === 'string' && rollNumber.trim() !== '') {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: 'i',
      };
    }

    if (
      typeof category === 'string' &&
      category.trim() !== '' &&
      category.trim().toLowerCase() !== 'all'
    ) {
      if (!COMPLAINT_CATEGORIES.includes(category.trim())) {
        return res.status(400).json({
          success: false,
          message: `Invalid category filter. Allowed values: ${COMPLAINT_CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category.trim();
    }

    if (
      typeof status === 'string' &&
      status.trim() !== '' &&
      status.trim().toLowerCase() !== 'all'
    ) {
      if (!COMPLAINT_STATUSES.includes(status.trim())) {
        return res.status(400).json({
          success: false,
          message: `Invalid status filter. Allowed values: ${COMPLAINT_STATUSES.join(', ')}`,
        });
      }
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    return next(error);
  }
};

// GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    return next(error);
  }
};

// PUT /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    if (
      updates.status !== undefined &&
      !COMPLAINT_STATUSES.includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: `Invalid status value. Allowed values: ${COMPLAINT_STATUSES.join(', ')}`,
      });
    }

    if (
      updates.category !== undefined &&
      !COMPLAINT_CATEGORIES.includes(updates.category)
    ) {
      return res.status(400).json({
        success: false,
        message: `Invalid category value. Allowed values: ${COMPLAINT_CATEGORIES.join(', ')}`,
      });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint updated successfully',
      data: updatedComplaint,
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (!deletedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully',
      data: deletedComplaint,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
