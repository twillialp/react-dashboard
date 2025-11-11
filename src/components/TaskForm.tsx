import React, { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { TaskFormProps, TaskFormData, TaskPriority, TaskStatus } from '../../types';


const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, taskToEdit, onClose }) => {
  const getInitialFormData = (): TaskFormData => ({
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: '',
    status: 'To Do',
  });

  const [formData, setFormData] = useState<TaskFormData>(getInitialFormData());
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (taskToEdit) {
      const { id, ...editableData } = taskToEdit;
      setFormData(editableData);
    } else {
      setFormData(getInitialFormData());
    }
    setErrors({});
  }, [taskToEdit]);

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required.';
    }
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="task-form-modal">
      <form onSubmit={handleSubmit} className="task-form">
        <h2>{taskToEdit ? 'Edit Task' : 'Add New Task'}</h2>
        
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} />
          {errors.title && <p className="error-feedback">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input type="date" id="dueDate" name="dueDate" value={formData.dueDate} onChange={handleChange} />
          {errors.dueDate && <p className="error-feedback">{errors.dueDate}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button">{taskToEdit ? 'Save Changes' : 'Add Task'}</button>
          <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;