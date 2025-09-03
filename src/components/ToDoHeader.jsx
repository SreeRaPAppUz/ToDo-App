import React, { useState } from 'react';
import "./css/ToDoHeader.css"

const ToDoHeader = ({ onAddTask }) => {
  const[task,setTask] = useState('');
  const ToDoTaskSubmit=(event)=>{
    event.preventDefault();
    if (task.trim() === ''){
      alert("Task Cannot be empty");
      return;
    }
    onAddTask(task);
    setTask('');
  }
  return (
    <div className="header">
        <div className="logo-section">
            <h1>ToDo App</h1>
        </div>
        <div className="Input-Section">
          <form action="" onSubmit={ToDoTaskSubmit}>
          <input type="text" name="ToDoTask" placeholder="Enter task" value={task} onChange={(e) => setTask(e.target.value)}/>
            <button type='submit'>Add</button>
          </form>
        </div>
    </div>
  )
}

export default ToDoHeader;
