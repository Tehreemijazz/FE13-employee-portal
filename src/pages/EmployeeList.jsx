import { Link, useLocation, useSearchParams } from "react-router-dom";

function EmployeeList({ employees, departments }) {
  // Query parameters: /employees?search=ali
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  // Navigation state: message sent from another page with navigate(..., { state })
  const location = useLocation();
  const message = location.state?.message;

  // Filter employees by the search text
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  // Helper: find the department name from its id
  const getDepartmentName = (departmentId) => {
    const dept = departments.find((d) => d.id === departmentId);
    return dept ? dept.name : "Unknown";
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;
    if (value) {
      setSearchParams({ search: value }); // URL becomes ?search=value
    } else {
      setSearchParams({}); // remove the query from the URL
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Employees</h1>
        <Link to="/employees/new" className="btn btn-primary">
          + Add Employee
        </Link>
      </div>

      {/* Success message from create / edit / delete */}
      {message && <p className="message">{message}</p>}

      <input
        className="search-input"
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={handleSearchChange}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.position}</td>
              <td>{getDepartmentName(emp.departmentId)}</td>
              <td>
                <Link to={`/employees/${emp.id}`}>View</Link>
                {" | "}
                <Link to={`/employees/${emp.id}/edit`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredEmployees.length === 0 && <p>No employees found.</p>}
    </div>
  );
}

export default EmployeeList;
