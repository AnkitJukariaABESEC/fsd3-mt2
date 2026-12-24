import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from "../services/complaint.service";

const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await getComplaintById(id);
        setComplaint(res.data);
        setSelectedStatus(res.data.status);
      } catch (err) {
        setFeedback({
          type: "error",
          message: err.message || "Failed to load complaint details",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setFeedback({ type: "", message: "" });
      const res = await updateComplaint(id, { status: selectedStatus });
      setComplaint(res.data);
      setFeedback({
        type: "success",
        message: `Complaint status updated to "${res.data.status}".`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to update status",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) {
      return;
    }
    try {
      setDeleting(true);
      await deleteComplaint(id);
      navigate("/complaints");
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to delete complaint",
      });
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
        Loading complaint details...
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="mx-auto max-w-xl space-y-4 rounded-xl border border-red-200 bg-white p-8 text-center">
        <p className="text-base font-semibold text-red-700">
          {feedback.message || "Complaint not found"}
        </p>
        <Link
          to="/complaints"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to All Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/complaints"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          &larr; Back to All Complaints
        </Link>
        <StatusBadge status={complaint.status} />
      </div>

      {feedback.message && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {complaint.category}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {complaint.location}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Complaint ID: <span className="font-mono">{complaint._id}</span>
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Student Name
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {complaint.studentName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Roll Number
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-slate-900">
              {complaint.rollNumber}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Email Address
            </dt>
            <dd className="mt-1 text-sm text-slate-700">{complaint.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Submitted On
            </dt>
            <dd className="mt-1 text-sm text-slate-700">
              {new Date(complaint.createdAt).toLocaleString()}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Description
          </h3>
          <p className="mt-2 whitespace-pre-line rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            {complaint.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-6">
          <form
            onSubmit={handleStatusUpdate}
            className="flex flex-wrap items-end gap-3"
          >
            <div>
              <label
                htmlFor="statusSelect"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Update Status
              </label>
              <select
                id="statusSelect"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Update Status"}
            </button>
          </form>

          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete Complaint"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
