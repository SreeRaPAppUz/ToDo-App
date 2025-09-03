import React from 'react';
import "./css/ToDoBody.css";

const ToDoBody = ({ tasks, onDeleteTask, onToggleTask, filter, setFilter }) => {
  
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // returns all the data
  });

  return (
    <>
      <div className="top">
        <p>
          <a 
            href="#" 
            className={filter === "all" ? "active" : ""} 
            onClick={(e) => { e.preventDefault(); setFilter("all"); }}
            data-count={tasks.length}
          >
            All
          </a>
        </p>
        <p>
          <a 
            href="#" 
            className={filter === "active" ? "active" : ""} 
            onClick={(e) => { e.preventDefault(); setFilter("active"); }}
            data-count={tasks.filter(t => !t.completed).length}
          >
            Active
          </a>
        </p>
        <p>
          <a 
            href="#" 
            className={filter === "completed" ? "active" : ""} 
            onClick={(e) => { e.preventDefault(); setFilter("completed"); }}
            data-count={tasks.filter(t => t.completed).length}
          >
            Completed
          </a>
        </p>
      </div>

      
      <div className='ToDo-Body'>
        <ul>
          {filteredTasks.length === 0 ? (
            <li className="emptystate">No Task Yet</li>
          ) : (
            filteredTasks.map(task => (
              <li key={task.id}>
                <input 
                  type="checkbox" 
                  className='checkbox-btn' 
                  checked={task.completed}
                  onChange={(e) => onToggleTask(task.id, e.target.checked)} 
                />
                <span className={`task-text ${task.completed ? "completed" : ""}`}>
                  {task.text}
                </span>
                <button 
                  className="delete-btn" 
                  onClick={() => onDeleteTask(task.id)}
                >
                  <svg viewBox="0 0 15 17.5" height="17.5" width="15" xmlns="http://www.w3.org/2000/svg" className="icon"> 
                    <path transform="translate(-2.5 -1.25)" d="M15,18.75H5A1.251,1.251,0,0,1,3.75,17.5V5H2.5V3.75h15V5H16.25V17.5A1.251,1.251,0,0,1,15,18.75ZM5,5V17.5H15V5Zm7.5,10H11.25V7.5H12.5V15ZM8.75,15H7.5V7.5H8.75V15ZM12.5,2.5h-5V1.25h5V2.5Z" /> 
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  );
};

export default ToDoBody;
