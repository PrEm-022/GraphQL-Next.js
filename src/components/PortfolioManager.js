import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';

/**
 * PortfolioManager Component (Section B)
 * Integrates state management, form inputs, list rendering,
 * conditional empty state rendering, and localStorage persistence.
 */
export default function PortfolioManager() {
  // Stateful array initialized from localStorage
  const [projects, setProjects] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedProjects = localStorage.getItem('creator_portfolio_projects');
      return savedProjects ? JSON.parse(savedProjects) : [];
    }
    return [];
  });

  // Sync state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('creator_portfolio_projects', JSON.stringify(projects));
  }, [projects]);

  // Handler to add a new project
  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  // Handler to delete a single project
  const handleDeleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  // Handler to clear all projects (wipe state and localStorage)
  const handleClearPortfolio = () => {
    setProjects([]);
    localStorage.removeItem('creator_portfolio_projects');
  };

  return (
    <div className="dashboard-grid">
      {/* Left Column: Form & Management */}
      <section className="glass-card fade-in">
        <div className="card-title">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-purple)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Add Project Details
        </div>
        
        <ProjectForm onAdd={handleAddProject} />
        
        {projects.length > 0 && (
          <>
            <div className="section-divider"></div>
            <button
              onClick={handleClearPortfolio}
              className="btn btn-danger"
              style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
            >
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
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Clear Portfolio
            </button>
          </>
        )}
      </section>

      {/* Right Column: Dynamic Project Feed */}
      <section className="glass-card fade-in" style={{ gridColumn: 'span 1' }}>
        <div className="card-title" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent-cyan)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            Project Portfolio
          </div>
          <span className="badge-count">{projects.length} {projects.length === 1 ? 'Project' : 'Projects'}</span>
        </div>

        {/* Conditional Rendering (Empty State vs List Grid) */}
        {projects.length === 0 ? (
          <div className="empty-state fade-in">
            <div className="empty-state-icon">📂</div>
            <h4 className="empty-state-title">Getting Started</h4>
            <p className="empty-state-text">
              You haven't added any projects to your portfolio yet! Use the form on the left to add your first project.
            </p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.description}
                year={project.year}
                onDelete={handleDeleteProject}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
