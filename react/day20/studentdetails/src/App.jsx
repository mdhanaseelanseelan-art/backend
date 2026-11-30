import { useState, useEffect, useRef } from 'react'
import React from 'react'

export const App = () => {
                                            
   
const [students,setStudents]=useState([])

 const nameRef=useRef(null)
 const emailRef=useRef(null)
 const ageRef=useRef(null)
 const courseRef=useRef(null)


 const handleAdd=()=>{

    if (
    !nameRef.current.value ||
    !emailRef.current.value ||
    !ageRef.current.value ||
    !courseRef.current.value
  ) {
    alert("Please fill all fields")
    return
  }

   const newStudent={ id: Date.now(),
                      name:nameRef.current.value,
                      email: emailRef.current.value,
                      age: ageRef.current.value,
                      course: courseRef.current.value}


             setStudents([...students,newStudent])   
             
             nameRef.current.value = ""
              emailRef.current.value = ""
              ageRef.current.value = ""
              courseRef.current.value = ""
              nameRef.current.focus()
 }

 const handleDelete=(id)=>{

    const del=students.filter((student)=>{return student.id !==id})
 
 
     setStudents(del)
 }     
                                                           
  return (
    <>
    
     <div>
       <h1>Student Management System</h1>
     </div>
    <div>
      <input type="text" name="username" ref={nameRef}  />
      <input type="email" name="useremail" ref={emailRef}  />
      <input type="number" name="userage" ref={ageRef}  />
      <input type="text" name="usercourse" ref={courseRef}  />
    </div>

    {students.map((student)=>(
      <div key={student.id}>
      <h3>{student.name}</h3>
      <p>{student.email}</p>
      <p>{student.age}</p>
      <p>{student.course}</p>
      <button onClick={()=>handleDelete(student.id)}> delete</button>
      </div>
      
      
    ))}

<button onClick={handleAdd}>Add Student</button>
    </>
  )
}
export default App



