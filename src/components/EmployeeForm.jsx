import { useState } from "react";
import { useNavigate } from "react-router-dom";

// One form used by BOTH the Create page and the Edit page
function EmployeeForm({ initialValues, departments, onSubmit, buttonText }) {
  const navigate = useNavigate();

  // Form values are stored in one state object
  const [formData, setFormData] = useState(initialValues);

  // Update the field that was typed in
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the browser from reloading the page

    // Convert text values from the inputs into numbers
    onSubmit({
      ...formData,
      departmentId: Number(formData.departmentId),
      salary: Number(formData.salary),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={formData.name} onChange={handleChange} required />
      </label>

      <label>
        Email
        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
      </label>

      <label>
        Position
        <input name="position" value={formData.position} onChange={handleChange} required />
      </label>

      <label>
        Department
        <select name="departmentId" value={formData.departmentId} onChange={handleChange} required>
          <option value="">-- Select department --</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.id}>
              {dept.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Salary
        <input name="salary" type="number" value={formData.salary} onChange={handleChange} required />
      </label>

      <div className="button-row">
        <button type="submit" className="btn btn-primary">
          {buttonText}
        </button>
        {/* navigate(-1) goes back one page in history */}
        <button type="button" className="btn" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;
