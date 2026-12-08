
import { useState, useMemo } from "react";

const App=()=> {
  
  const [employees] = useState([
    { id: 1, name: "Arun", department: "Frontend", salary: 35000 },
    { id: 2, name: "Bala", department: "Backend", salary: 45000 },
    { id: 3, name: "Charan", department: "HR", salary: 30000 },
    { id: 4, name: "Deepak", department: "Frontend", salary: 40000 },
    { id: 5, name: "Ezhil", department: "Backend", salary: 50000 },
    { id: 6, name: "Gokul", department: "HR", salary: 28000 },
    { id: 7, name: "Hari", department: "Frontend", salary: 55000 },
    { id: 8, name: "Kumar", department: "Backend", salary: 38000 },
    { id: 9, name: "Mani", department: "HR", salary: 32000 },
    { id: 10, name: "Raj", department: "Frontend", salary: 60000 }
  ]);

  
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [theme, setTheme] = useState("light");

  
  const filteredEmployees = useMemo(() => {
    let result = employees.filter((emp) => {
      const matchName = emp.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchDepartment =
        department === "All" || emp.department === department;

      return matchName && matchDepartment;
    });

    if (sortOrder === "low") {
      result.sort((a, b) => a.salary - b.salary);
    } else if (sortOrder === "high") {
      result.sort((a, b) => b.salary - a.salary);
    }

    return result;
  }, [employees, search, department, sortOrder]);


  const totalSalary = useMemo(() => {
    return filteredEmployees.reduce(
      (total, emp) => total + emp.salary,
      0
    );
  }, [filteredEmployees]);


  const departments = useMemo(() => {
    return ["All", ...new Set(employees.map((emp) => emp.department))];
  }, [employees]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: theme === "light" ? "#f3f4f6" : "#111827",
        color: theme === "light" ? "#111827" : "white"
      }}
    >
      <h1>Employee Management</h1>

    
      <button onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

    
      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      
      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

    
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

    
      <h2>
        Total Salary: ₹{totalSalary.toLocaleString("en-IN")}
      </h2>

     
      <div style={{ overflowX: "auto" }}>
        <table
          border="1"
          cellPadding="12"
          width="100%"
          style={{
            borderCollapse: "collapse",
            background: theme === "light" ? "white" : "#1f2937",
            color: theme === "light" ? "black" : "white"
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>₹{emp.salary.toLocaleString("en-IN")}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Employees Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p>Showing {filteredEmployees.length} employees</p>
    </div>
  );
}

export default App;






