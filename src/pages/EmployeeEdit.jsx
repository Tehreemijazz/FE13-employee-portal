import { Link, useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";

function EmployeeEdit({ employees, departments, updateEmployee }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const employee = employees.find((emp) => emp.id === Number(id));

  if (!employee) {
    return (
      <div>
        <h1>Employee not found</h1>
        <Link to="/employees">Back to employees</Link>
      </div>
    );
  }

  const handleUpdate = (formData) => {
    updateEmployee(employee.id, formData);
    // After saving, open the detail page of this employee
    navigate(`/employees/${employee.id}`);
  };

  return (
    <div>
      <h1>Edit Employee</h1>
      <EmployeeForm
        initialValues={employee}
        departments={departments}
        onSubmit={handleUpdate}
        buttonText="Save Changes"
      />
    </div>
  );
}

export default EmployeeEdit;
