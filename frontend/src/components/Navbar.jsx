import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold shadow-sm">
            CF
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight text-slate-900">
              Campus Facility Portal
            </h1>
            <p className="text-xs text-slate-500">
              Complaint Management System
            </p>
          </div>
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" className={linkClass}>
            Submit Complaint
          </NavLink>
          <NavLink to="/complaints" className={linkClass}>
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
