import React from 'react';
import { TaskItemProps, TaskStatus } from '../../types';


const TaskItem: React.FC<TaskItemProps> = ({ task, onDeleteTask, onUpdateTaskStatus }) => {
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdateTaskStatus(task.id, e.target.value as TaskStatus);
  };

  return (
    <li className="task-item">
      <div className="task-details">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <div className="task-meta">
          <span>Priority: {task.priority}</span>
          <span>Due: {task.dueDate}</span>
        </div>
      </div>
      <div className="task-actions">
        <select value={task.status} onChange={handleStatusChange} className="task-status-select">
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <button onClick={() => onDeleteTask(task.id)} className="delete-button">Delete</button>
      </div>
    </li>
  );
};

export default TaskItem;