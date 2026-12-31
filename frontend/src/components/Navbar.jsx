import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          Job Application Tracker
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/applications"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Applications
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
