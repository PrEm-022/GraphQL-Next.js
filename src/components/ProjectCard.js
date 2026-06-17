import React from 'react';

/**
 * Reusable ProjectCard Component
 * Displays a Project's Title, Description, and Year.
 * Takes the project object as well as an optional onDelete function.
 */
export default function ProjectCard({ id, title, description, year, onDelete }) {
  return (
    <article className="project-card fade-in">
      <div>
        <div className="project-header">
          <h3 className="project-title">{title}</h3>
          <span className="project-year">{year}</span>
        </div>
        <p className="project-desc">{description}</p>
      </div>
      
      {onDelete && (
        <button
          onClick={() => onDelete(id)}
          className="btn btn-danger btn-action-sm"
          title="Remove project"
          style={{ alignSelf: 'flex-end', marginTop: 'auto' }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6" />
          </svg>
          Delete
        </button>
      )}
    </article>
  );
}
