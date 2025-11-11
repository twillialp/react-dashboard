import React, { useState, useMemo } from 'react';
import { TaskListProps } from '../../types';
import TaskItem from './TaskItem';


const TaskList: React.FC<TaskListProps> = ({ tasks, onDeleteTask, onUpdateTaskStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortCriteria, setSortCriteria] = useState<'dueDate' | 'priority'>('dueDate');

  const filteredAndSortedTasks = useMemo(() => {
    let filteredTasks = tasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filteredTasks.sort((a, b) => {
      if (sortCriteria === 'dueDate') {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else { 
        const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
    });

    return filteredTasks;
  }, [tasks, searchTerm, sortCriteria]);

  return (
    <div className="task-list-container">
      <div className="task-list-controls">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
  
      </div>
      <ul className="task-list">
        {filteredAndSortedTasks.map(task => (
          <TaskItem key={task.id} task={task} onDeleteTask={onDeleteTask} onUpdateTaskStatus={onUpdateTaskStatus} />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
