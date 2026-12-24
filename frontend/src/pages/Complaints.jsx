import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import {
  deleteComplaint,
  getAllComplaints,
  updateComplaint,
} from "../services/complaint.service";

const CATEGORIES = [
  "All",
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const STATUSES = ["All", "Pending", "In Progress", "Resolved"];

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchComplaints = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getAllComplaints({ rollNumber, category, status });
      setComplaints(res.data || []);
    } catch (err) {
      setError(err.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  }, [rollNumber, category, status]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      setError("");
      const res = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
    } catch (err) {
      setError(err.message || "Failed to update complaint status");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) {
      return;
    }
    try {
      setDeletingId(id);
      setError("");
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete complaint");
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setRollNumber("");
    setCategory("All");
    setStatus("All");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            All Complaints
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Search by roll number, filter by category or status, and manage
            resolutions.
          </p>
        </div>

        <Link
          to="/submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + New Complaint
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="searchRoll"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Search by Roll Number
          </label>
          <input
            id="searchRoll"
            type="text"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="Enter roll number (e.g., 22CSE104)"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="filterCategory"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Category
          </label>
          <select
            id="filterCategory"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filterStatus"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Status
          </label>
          <select
            id="filterStatus"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(rollNumber || category !== "All" || status !== "All") && (
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>Showing {complaints.length} matching complaint(s)</span>
          <button
            type="button"
            onClick={handleResetFilters}
            className="font-medium text-blue-600 hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading complaints...
        </div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          updatingId={updatingId}
          deletingId={deletingId}
        />
      )}
    </div>
  );
};

export default Complaints;
