import { NavLink, Outlet } from "react-router-dom";

// A function that gives the "active" class to the link of the current page
const getLinkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

function Layout() {
  return (
    <div className="app">
      {/* ----- Header / Navbar (shown on every page) ----- */}
      <header className="navbar">
        <h2 className="logo">Employee Portal</h2>

        <nav className="nav-links">
          {/* "end" makes Dashboard active only on exactly "/" */}
          <NavLink to="/" end className={getLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/employees" className={getLinkClass}>
            Employees
          </NavLink>
          <NavLink to="/departments" className={getLinkClass}>
            Departments
          </NavLink>
        </nav>
      </header>

      {/* ----- Page content: the matching child route renders here ----- */}
      <main className="content">
        <Outlet />
      </main>

      {/* ----- Footer ----- */}
      <footer className="footer">
        <p>Employee Management Portal - React Router Assignment</p>
      </footer>
    </div>
  );
}

export default Layout;
