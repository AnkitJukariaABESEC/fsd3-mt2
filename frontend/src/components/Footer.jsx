// Update with your actual Name and Roll Number before final submission
export const STUDENT_INFO = {
  name: "Ankit Jukaria",
  rollNumber: "2500320100207",
};

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          Campus Facility Complaint Management System &copy;{" "}
          {new Date().getFullYear()}
        </p>
        <p className="font-medium text-slate-700">
          Submitted by: {STUDENT_INFO.name} | Roll No: {STUDENT_INFO.rollNumber}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
