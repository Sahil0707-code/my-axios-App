import React, { useState } from "react";
import { showAllEmployees } from "./services";

function ShowAll() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = () => {
    showAllEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((err) => {
        console.log("Error --> ", err);
      });
  };

  return (
    <div>
      <button onClick={loadEmployees}>Show Employees</button>

      {employees.length > 0 && (
        <table border="1" style={{ margin: "20px auto" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>ROLE</th>
              <th>SALARY</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ShowAll;