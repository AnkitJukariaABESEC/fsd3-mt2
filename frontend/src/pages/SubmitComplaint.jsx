import { useState } from "react";
import { Link } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";

const SubmitComplaint = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleCreateComplaint = async (formData) => {
    try {
      setIsSubmitting(true);
      setFeedback({ type: "", message: "" });
      await createComplaint(formData);
      setFeedback({
        type: "success",
        message:
          "Complaint submitted successfully! Its initial status is set to Pending.",
      });
      return true;
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to submit complaint. Please try again.",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Submit a Complaint
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Report any campus facility issue so the maintenance team can resolve
            it.
          </p>
        </div>

        <Link
          to="/complaints"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          View All Complaints &rarr;
        </Link>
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
        <ComplaintForm
          onSubmit={handleCreateComplaint}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};

export default SubmitComplaint;
