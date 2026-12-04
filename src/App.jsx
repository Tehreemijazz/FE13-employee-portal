import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import initialEmployees from "./data/employees";
import departments from "./data/departments";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetail from "./pages/EmployeeDetail";
import EmployeeCreate from "./pages/EmployeeCreate";
import EmployeeEdit from "./pages/EmployeeEdit";
import DepartmentList from "./pages/DepartmentList";
import DepartmentDetail from "./pages/DepartmentDetail";
import NotFound from "./pages/NotFound";

function App() {
  // All employees live here, so every page can share the same data
  const [employees, setEmployees] = useState(initialEmployees);

  // ----- Functions that change the employee data -----
  const addEmployee = (newEmployee) => {
    const employeeWithId = { ...newEmployee, id: Date.now() };
    setEmployees([...employees, employeeWithId]);
  };

  const updateEmployee = (id, updatedData) => {
    setEmployees(
      employees.map((emp) => (emp.id === id ? { ...emp, ...updatedData } : emp))
    );
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <Routes>
      {/* Layout route: navbar + <Outlet /> for every child page */}
      <Route path="/" element={<Layout />}>
        {/* Index route: shown at "/" */}
        <Route index element={<Dashboard employees={employees} departments={departments} />} />

        {/* Nested routes for employees: /employees/... */}
        <Route path="employees">
          <Route index element={<EmployeeList employees={employees} departments={departments} />} />
          <Route path="new" element={<EmployeeCreate departments={departments} addEmployee={addEmployee} />} />
          {/* Dynamic route: ":id" changes for each employee */}
          <Route path=":id" element={<EmployeeDetail employees={employees} departments={departments} deleteEmployee={deleteEmployee} />} />
          <Route path=":id/edit" element={<EmployeeEdit employees={employees} departments={departments} updateEmployee={updateEmployee} />} />
        </Route>

        {/* Nested routes for departments: /departments/... */}
        <Route path="departments">
          <Route index element={<DepartmentList departments={departments} employees={employees} />} />
          <Route path=":id" element={<DepartmentDetail departments={departments} employees={employees} />} />
        </Route>

        {/* 404 page: matches any URL that did not match above */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
