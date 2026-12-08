
import { useState, useEffect } from "react";

const App=()=> {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: ""
  });

  const [editId, setEditId] = useState(null);

  // Read data from LocalStorage
  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem("students")
    );

    if (savedStudents) {
      setStudents(savedStudents);
    }
  }, []);

  // Save data to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.age ||
      !formData.course.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {

      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, ...formData }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);

    } else {

      const newStudent = {
        id: Date.now(),
        ...formData
      };

      setStudents([...students, newStudent]);
    }

    setFormData({
      name: "",
      email: "",
      age: "",
      course: ""
    });
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course
    });

    setEditId(student.id);
  };

  // Delete student
  const handleDelete = (id) => {
    const filteredStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(filteredStudents);
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Student Management System</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

      </form>

      <h2>Student Details</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student, index) => (

            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>

              <td>
                <button onClick={() => handleEdit(student)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;
