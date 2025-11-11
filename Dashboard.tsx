import React, { useState, useMemo, useEffect } from 'react';
import { Task, TaskFormData, FilterOptions, TaskStatus } from '../../types';
import TaskList from '../TaskList/TaskList';
import TaskForm from '../TaskForm/TaskForm';
import TaskFilter from '../TaskFilter';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [
      { id: '1', title: 'Set up project structure', description: 'Task 1', status: 'Done', priority: 'High', dueDate: '2025-11-10' },
      { id: '2', title: 'Define TypeScript types', description: 'Task 2', status: 'In Progress', priority: 'High', dueDate: '2025-11-11' },
      { id: '3', title: 'Build Task components', description: 'Task 3', status: 'To Do', priority: 'Medium', dueDate: '2025-11-12' },
    ];
  });

  const [filters, setFilters] = useState<FilterOptions>({
    status: 'All',
    priority: 'All',
    searchTerm: '',
  });

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleFormSubmit = (taskData: TaskFormData) => {
    if (taskToEdit) {
      
      setTasks(tasks.map(task => 
        task.id === taskToEdit.id ? { ...task, ...taskData } : task
      ));
    } else {
      
      const newTask: Task = {
        id: crypto.randomUUID(),
        ...taskData,
      };
      setTasks([...tasks, newTask]);
    }
    setIsFormVisible(false);
    setTaskToEdit(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsFormVisible(true);
  };

  const handleCloseForm = () => {
    setIsFormVisible(false);
    setTaskToEdit(null);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const statusMatch = filters.status === 'All' || task.status === filters.status;
      const priorityMatch = filters.priority === 'All' || task.priority === filters.priority;
      const searchTermMatch = task.title.toLowerCase().includes(filters.searchTerm.toLowerCase());
      return statusMatch && priorityMatch && searchTermMatch;
    });
  }, [tasks, filters]);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Task Management Dashboard</h1>
        <button onClick={() => setIsFormVisible(true)} className="add-task-button">
          Add New Task
        </button>
      </header>

      <main className="dashboard-main">
        <TaskFilter onFilterChange={handleFilterChange} />
        
        <TaskList 
          tasks={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onUpdateTaskStatus={handleUpdateTaskStatus}
     
        />
      </main>

      {isFormVisible && (
        <TaskForm 
          onSubmit={handleFormSubmit}
          taskToEdit={taskToEdit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default Dashboard;