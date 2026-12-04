import { Link, useNavigate, useParams } from "react-router-dom";

function DepartmentDetail({ departments, employees }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const department = departments.find((d) => d.id === Number(id));

  if (!department) {
    return (
      <div>
        <h1>Department not found</h1>
        <Link to="/departments">Back to departments</Link>
      </div>
    );
  }

  // Employees who belong to this department
  const departmentEmployees = employees.filter((emp) => emp.departmentId === department.id);

  return (
    <div>
      <h1>{department.name}</h1>
      <p>{department.description}</p>

      <h2>Employees in this department</h2>
      {departmentEmployees.length === 0 ? (
        <p>No employees in this department yet.</p>
      ) : (
        <ul className="simple-list">
          {departmentEmployees.map((emp) => (
            <li key={emp.id}>
              <Link to={`/employees/${emp.id}`}>{emp.name}</Link> - {emp.position}
            </li>
          ))}
        </ul>
      )}

      <button className="btn" onClick={() => navigate("/departments")}>
        Back to Departments
      </button>
    </div>
  );
}

export default DepartmentDetail;
