import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

const ComplaintList = ({
  complaints,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
}) => {
  if (complaints.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-base font-medium text-slate-700">
          No complaints found
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting your search or filter criteria, or submit a new
          complaint.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-4 py-3.5">Student</th>
              <th className="px-4 py-3.5">Roll No.</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Location</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Update Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {complaints.map((complaint) => (
              <tr
                key={complaint._id}
                className="transition-colors hover:bg-slate-50/70"
              >
                <td className="px-4 py-3.5">
                  <div className="font-medium text-slate-900">
                    {complaint.studentName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {complaint.email}
                  </div>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs font-medium text-slate-700">
                  {complaint.rollNumber}
                </td>
                <td className="px-4 py-3.5 text-slate-700">
                  {complaint.category}
                </td>
                <td className="max-w-[200px] truncate px-4 py-3.5 text-slate-600">
                  {complaint.location}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={complaint.status} />
                </td>
                <td className="px-4 py-3.5">
                  <select
                    aria-label={`Update status for ${complaint.studentName}`}
                    value={complaint.status}
                    disabled={updatingId === complaint._id}
                    onChange={(e) =>
                      onStatusChange(complaint._id, e.target.value)
                    }
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none disabled:opacity-60"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      disabled={deletingId === complaint._id}
                      onClick={() => onDelete(complaint._id)}
                      className="rounded-md bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-60"
                    >
                      {deletingId === complaint._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintList;
