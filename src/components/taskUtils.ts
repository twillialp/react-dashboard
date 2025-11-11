import { Task, FilterOptions, TaskFormData, TaskPriority } from '../types';

export const filterTasks = (tasks: Task[], filters: FilterOptions): Task[] => {
  return tasks.filter(task => {
    const statusMatch = filters.status === 'All' || task.status === filters.status;
    const priorityMatch = filters.priority === 'All' || task.priority === filters.priority;
    const searchTermMatch = task.title.toLowerCase().includes(filters.searchTerm.toLowerCase());
    return statusMatch && priorityMatch && searchTermMatch;
  });
};


export const sortTasks = (tasks: Task[], sortBy: 'dueDate' | 'priority'): Task[] => {
  const sortedTasks = [...tasks]; 
  sortedTasks.sort((a, b) => {
    if (sortBy === 'dueDate') {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else { 
      const priorityOrder: Record<TaskPriority, number> = { 'High': 1, 'Medium': 2, 'Low': 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
  });
  return sortedTasks;
};


export const validateTaskForm = (formData: TaskFormData): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};
  if (!formData.title.trim()) {
    errors.title = 'Title is required.';
  }
  if (!formData.dueDate) {
    errors.dueDate = 'Due date is required.';
  }
  return errors;
};


export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC', 
  });
};