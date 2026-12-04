import { Link } from "react-router-dom";

function DepartmentList({ departments, employees }) {
  return (
    <div>
      <h1>Departments</h1>

      <div className="card-grid">
        {departments.map((dept) => {
          // Count employees in this department
          const count = employees.filter((emp) => emp.departmentId === dept.id).length;

          return (
            <div className="card" key={dept.id}>
              <h3>{dept.name}</h3>
              <p>{dept.description}</p>
              <p>
                <strong>Employees:</strong> {count}
              </p>
              <Link to={`/departments/${dept.id}`}>View Details</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DepartmentList;
