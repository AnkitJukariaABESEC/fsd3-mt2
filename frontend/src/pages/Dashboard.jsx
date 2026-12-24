import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getAllComplaints } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");
        const [statsRes, complaintsRes] = await Promise.all([
          getDashboardStats(),
          getAllComplaints(),
        ]);
        setStats(statsRes.data);
        setRecentComplaints((complaintsRes.data || []).slice(0, 5));
      } catch (err) {
        setError(err.message || "Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const cards = [
    {
      label: "Total Complaints",
      value: stats.totalComplaints,
      accent: "border-l-slate-700 text-slate-900",
      bg: "bg-slate-100 text-slate-700",
    },
    {
      label: "Pending",
      value: stats.pendingComplaints,
      accent: "border-l-amber-500 text-amber-700",
      bg: "bg-amber-50 text-amber-700",
    },
    {
      label: "In Progress",
      value: stats.inProgressComplaints,
      accent: "border-l-blue-600 text-blue-700",
      bg: "bg-blue-50 text-blue-700",
    },
    {
      label: "Resolved",
      value: stats.resolvedComplaints,
      accent: "border-l-emerald-600 text-emerald-700",
      bg: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Overview of campus facility complaints and resolution progress.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            + Submit Complaint
          </Link>
          <Link
            to="/complaints"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            Manage All
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border border-slate-200 border-l-4 bg-white p-5 shadow-sm ${card.accent}`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-bold">
              {loading ? "—" : card.value}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-900">
            Recent Complaints
          </h3>
          <Link
            to="/complaints"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Loading recent complaints...
          </div>
        ) : recentComplaints.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No complaints submitted yet.{" "}
            <Link to="/submit" className="font-medium text-blue-600 underline">
              Submit the first complaint
            </Link>
            .
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentComplaints.map((item) => (
              <li
                key={item._id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <Link
                      to={`/complaints/${item._id}`}
                      className="truncate font-semibold text-slate-900 hover:text-blue-600"
                    >
                      {item.category} — {item.location}
                    </Link>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {item.studentName} ({item.rollNumber}) &bull;{" "}
                    {item.description}
                  </p>
                </div>
                <Link
                  to={`/complaints/${item._id}`}
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  Details
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
