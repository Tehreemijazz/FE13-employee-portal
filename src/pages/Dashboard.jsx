import { Link } from "react-router-dom";

function Dashboard({ employees, departments }) {
  // Add up all salaries
  const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);

  // Show only the last 3 employees
  const recentEmployees = employees.slice(-3);

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Summary cards */}
      <div className="card-grid">
        <div className="card">
          <h3>Total Employees</h3>
          <p className="big-number">{employees.length}</p>
        </div>
        <div className="card">
          <h3>Departments</h3>
          <p className="big-number">{departments.length}</p>
        </div>
        <div className="card">
          <h3>Total Salary</h3>
          <p className="big-number">${totalSalary.toLocaleString()}</p>
        </div>
      </div>

      {/* Recently added employees */}
      <h2>Recent Employees</h2>
      <ul className="simple-list">
        {recentEmployees.map((emp) => (
          <li key={emp.id}>
            <Link to={`/employees/${emp.id}`}>{emp.name}</Link> - {emp.position}
          </li>
        ))}
      </ul>

      {/* Quick links */}
      <div className="button-row">
        <Link to="/employees/new" className="btn btn-primary">
          + Add Employee
        </Link>
        <Link to="/employees" className="btn">
          View All Employees
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
