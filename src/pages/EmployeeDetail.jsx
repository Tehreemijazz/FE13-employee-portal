import { Link, useNavigate, useParams } from "react-router-dom";

function EmployeeDetail({ employees, departments, deleteEmployee }) {
  // Read the ":id" part of the URL (it is always a string)
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the employee with this id
  const employee = employees.find((emp) => emp.id === Number(id));

  // If the id does not exist, show a friendly message
  if (!employee) {
    return (
      <div>
        <h1>Employee not found</h1>
        <Link to="/employees">Back to employees</Link>
      </div>
    );
  }

  const department = departments.find((d) => d.id === employee.departmentId);

  const handleDelete = () => {
    if (window.confirm(`Delete ${employee.name}?`)) {
      deleteEmployee(employee.id);
      // Programmatic navigation + send a message using state
      navigate("/employees", { state: { message: `${employee.name} was deleted.` } });
    }
  };

  return (
    <div>
      <h1>{employee.name}</h1>

      <div className="card detail-card">
        <p><strong>ID:</strong> {employee.id}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Position:</strong> {employee.position}</p>
        <p>
          <strong>Department:</strong>{" "}
          {department ? <Link to={`/departments/${department.id}`}>{department.name}</Link> : "Unknown"}
        </p>
        <p><strong>Salary:</strong> ${employee.salary.toLocaleString()}</p>
      </div>

      <div className="button-row">
        <Link to={`/employees/${employee.id}/edit`} className="btn btn-primary">
          Edit
        </Link>
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
        <button className="btn" onClick={() => navigate("/employees")}>
          Back to List
        </button>
      </div>
    </div>
  );
}

export default EmployeeDetail;
