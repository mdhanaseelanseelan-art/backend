
import { useState, useMemo } from "react";

const employees = [
  { id: 1, name: "Arun", department: "IT", salary: 45000 },
  { id: 2, name: "Bala", department: "HR", salary: 30000 },
  { id: 3, name: "Kumar", department: "IT", salary: 55000 },
  { id: 4, name: "Priya", department: "Finance", salary: 40000 },
  { id: 5, name: "Divya", department: "HR", salary: 35000 },
  { id: 6, name: "Ravi", department: "IT", salary: 60000 },
  { id: 7, name: "Meena", department: "Finance", salary: 50000 },
  { id: 8, name: "Vijay", department: "IT", salary: 25000 },
  { id: 9, name: "Anitha", department: "HR", salary: 42000 },
  { id: 10, name: "Suresh", department: "Finance", salary: 65000 }
];

const App = () => {

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("default");
  const [dark, setDark] = useState(false);

  
  const filteredEmployees = useMemo(() => {

    let result = employees.filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    );

    if (department !== "All") {
      result = result.filter(
        (emp) => emp.department === department
      );
    }

    if (sort === "low") {
      result = [...result].sort((a, b) => a.salary - b.salary);
    }

    if (sort === "high") {
      result = [...result].sort((a, b) => b.salary - a.salary);
    }

    return result;

  }, [search, department, sort]);

  
  const totalSalary = useMemo(() => {
    return filteredEmployees.reduce(
      (total, emp) => total + emp.salary,
      0
    );
  }, [filteredEmployees]);

  return (

    <div style={{
      background: dark ? "#222" : "#f5f5f5",
      color: dark ? "white" : "black",
      minHeight: "100vh",
      padding: "30px"
    }}>

      <h1>Employee Management</h1>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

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
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Default Salary</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>
        Total Employees: {filteredEmployees.length}
      </h3>

      <h3>
        Total Salary: ₹{totalSalary.toLocaleString("en-IN")}
      </h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "15px"
      }}>

        {filteredEmployees.length === 0 ? (
          <p>No Employees Found</p>
        ) : (
          filteredEmployees.map((emp) => (
            <div key={emp.id} style={{
              background: dark ? "#444" : "white",
              padding: "15px",
              borderRadius: "10px"
            }}>
              <h3>{emp.name}</h3>
              <p>Department: {emp.department}</p>
              <p>Salary: ₹{emp.salary.toLocaleString("en-IN")}</p>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default App;
