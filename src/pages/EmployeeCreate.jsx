import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";

function EmployeeCreate({ departments, addEmployee }) {
  const navigate = useNavigate();

  // Empty values for a new employee
  const emptyEmployee = {
    name: "",
    email: "",
    position: "",
    departmentId: "",
    salary: "",
  };

  const handleCreate = (formData) => {
    addEmployee(formData);
    // Go to the list page after saving
    navigate("/employees", { state: { message: `${formData.name} was added successfully.` } });
  };

  return (
    <div>
      <h1>Add New Employee</h1>
      <EmployeeForm
        initialValues={emptyEmployee}
        departments={departments}
        onSubmit={handleCreate}
        buttonText="Create Employee"
      />
    </div>
  );
}

export default EmployeeCreate;
