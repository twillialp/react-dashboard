import React, { useState, useEffect, ChangeEvent } from 'react';
import { TaskFilterProps, FilterOptions } from '../../types';

const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<FilterOptions>({
    status: 'All',
    priority: 'All',
    searchTerm: '',
  });

  
  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  return (
    <div className="task-filter">
      <div className="filter-group">
        <label htmlFor="searchTerm">Search</label>
        <input
          type="text"
          id="searchTerm"
          name="searchTerm"
          placeholder="Search by title..."
          value={filters.searchTerm}
          onChange={handleInputChange}
        />
      </div>
      <div className="filter-group">
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={filters.status} onChange={handleInputChange}>
          <option value="All">All</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilter;