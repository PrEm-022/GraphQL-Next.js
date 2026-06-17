import React, { useState } from 'react';

/**
 * ProjectForm Component
 * Renders inputs to add a new project to the portfolio.
 * Includes validation for title, description, and year.
 */
export default function ProjectForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Project title is required';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Description should be at least 10 characters';
    }
    
    const yearNum = parseInt(year, 10);
    if (!year.trim()) {
      newErrors.year = 'Year is required';
    } else if (isNaN(yearNum) || yearNum < 1900 || yearNum > 2100) {
      newErrors.year = 'Please enter a valid year (1900 - 2100)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Call parent handler
    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      year: yearNum,
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setYear(new Date().getFullYear().toString());
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="bio-manager-form fade-in">
      <div className="form-group">
        <label htmlFor="proj-title" className="form-label">Project Title</label>
        <input
          id="proj-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
          placeholder="e.g. AI Content Generator"
        />
        {errors.title && <p className="error-text">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="proj-desc" className="form-label">Description</label>
        <textarea
          id="proj-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-textarea"
          placeholder="What did you build? What technologies did you use?"
        />
        {errors.description && <p className="error-text">{errors.description}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="proj-year" className="form-label">Year Completed</label>
        <input
          id="proj-year"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="form-input"
          placeholder="e.g. 2026"
        />
        {errors.year && <p className="error-text">{errors.year}</p>}
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Project to Portfolio
      </button>
    </form>
  );
}
