
import React, { useRef, useState, useEffect } from 'react'

const App = () => {

  // 1. Create references
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const ageRef = useRef(null)

  // 2. Store student details
  const [students, setStudents] = useState([])

  // 3. Automatically focus Name input
  useEffect(() => {
    nameRef.current.focus()
  }, [])

  // 4. Add student function
  const handleAdd = () => {

    const student = {
      id: Date.now(),
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value
    }

    // Validation
    if (!student.name || !student.email || !student.age) {
      alert("Please fill all fields")
      return
    }

    // Add object to array
    setStudents([...students, student])

    // Clear input fields
    nameRef.current.value = ""
    emailRef.current.value = ""
    ageRef.current.value = ""

    // Focus Name input again
    nameRef.current.focus()
  }

  return (
    <div>

      <h2>Student Management</h2>

      {/* Student Form */}
      <input
        type="text"
        placeholder="Enter Name"
        ref={nameRef}
      />

      <input
        type="email"
        placeholder="Enter Email"
        ref={emailRef}
      />

      <input
        type="number"
        placeholder="Enter Age"
        ref={ageRef}
      />

      <button onClick={handleAdd}>
        Add Student
      </button>

      <hr />

      {/* Display Students */}
      <h3>Student List</h3>

      {students.length === 0 ? (
        <p>No Students Found</p>
      ) : (
        students.map((student) => (
          <div key={student.id}>
            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Age: {student.age}</p>
            <hr />
          </div>
        ))
      )}

    </div>
  )
}

export default App
