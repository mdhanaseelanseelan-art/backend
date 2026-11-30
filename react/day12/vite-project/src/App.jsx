
import { useState } from 'react'
import React from 'react'
import './App.css'

const App = () => {

  const [obj,SetObj]=useState({usertask:"",taskdate:"",status:""})
  const [saveData,SetSaveData]=useState([])
  const [Edit,SetEdit]=useState(null)

  const handleChange=(e)=>{  
    SetObj({...obj,[e.target.name]:e.target.value})        
  }      

  const handleAdd=()=>{                         

    if(Edit===null){

      const datas={id:Date.now(),...obj}
      SetSaveData((p)=>[...p,datas])
      SetObj({usertask:"",taskdate:"",status:""})

    }
    else{

      SetSaveData((p)=>p.map((e)=>
        e.id===Edit?{...e,...obj}:e     
      ))

      SetObj({usertask:"",taskdate:"",status:""})
      SetEdit(null)

    }
  }

  const handleEdit=(datas)=>{

    SetObj({
      usertask:datas.usertask,
      taskdate:datas.taskdate,
      status:datas.status
    })

    SetEdit(datas.id)
  }

  const handleDelete=(id)=>{
    SetSaveData((p)=>p.filter((e)=>e.id!==id))
  }

  return (
    <div className="main">

      <div className="container">

        <h1>Task Manager</h1>
        <p className="subtitle">Manage your daily tasks</p>

        <div className="form">

          <input
            type="text"
            name="usertask"
            placeholder="Enter your task"
            onChange={handleChange}
            value={obj.usertask}
          />

          <input
            type="date"
            name="taskdate"
            onChange={handleChange}
            value={obj.taskdate}
          />

          <select
            name="status"
            onChange={handleChange}
            value={obj.status}
          >
            <option value="">Select Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <button className="add-btn" onClick={handleAdd}>
            {Edit===null?"Add Task":"Update Task"}
          </button>

        </div>

        <h2>My Tasks ({saveData.length})</h2>

        <div className="task-list">

          {saveData.map((e,i)=>(
            <div className="task-card" key={e.id}>

              <div className="task-info">
                <h3>{e.usertask}</h3>
                <p>{e.taskdate}</p>
                <span className={e.status}>
                  {e.status}
                </span>
              </div>

              <div className="actions">
                <button className="edit-btn" onClick={()=>handleEdit(e)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={()=>handleDelete(e.id)}>
                  Delete
                </button>
              </div>

            </div>
          ))}

          {saveData.length===0 && (
            <p className="empty">No tasks added yet!</p>
          )}

        </div>

      </div>

    </div>
  )
}

export default App
