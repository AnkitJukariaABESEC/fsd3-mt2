import Complaint from "../models/Complaint.js";

/**
 * GET /api/dashboard
 * Returns total, pending, in-progress, and resolved complaint counts.
 */
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints,
    ] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalComplaints,
        pendingComplaints,
        inProgressComplaints,
        resolvedComplaints,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
      error: error.message,
    });
  }
};
