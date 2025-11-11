
export type TaskStatus = 'To Do' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

export type TaskFormData = Omit<Task, 'id'>;

export interface FilterOptions {
  status: TaskStatus | 'All';
  priority: TaskPriority | 'All';
  searchTerm: string;
}

export interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (taskId: string) => void;
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
}

export interface TaskItemProps {
  task: Task;
  onDeleteTask: (taskId: string) => void;
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
}

export interface TaskFormProps {
  onSubmit: (taskData: TaskFormData) => void;
  taskToEdit?: Task | null;
  onClose: () => void;
}

export interface TaskFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
}