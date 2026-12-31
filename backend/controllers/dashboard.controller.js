const { Complaint } = require('../models/Complaint');

// GET /api/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const [statusCounts, total] = await Promise.all([
      Complaint.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]),
      Complaint.countDocuments(),
    ]);

    const counts = {
      pending: 0,
      inProgress: 0,
      resolved: 0,
    };

    for (const entry of statusCounts) {
      if (entry._id === 'Pending') {
        counts.pending = entry.count;
      } else if (entry._id === 'In Progress') {
        counts.inProgress = entry.count;
      } else if (entry._id === 'Resolved') {
        counts.resolved = entry.count;
      }
    }

    const payload = {
      total,
      pending: counts.pending,
      inProgress: counts.inProgress,
      resolved: counts.resolved,
    };

    return res.status(200).json({
      success: true,
      ...payload,
      data: payload,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardStats,
};
