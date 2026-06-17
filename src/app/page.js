'use client';

import React, { useState } from 'react';
import PortfolioManager from '../components/PortfolioManager';
import BioStack from '../components/BioStack';

/**
 * Main Home Page
 * Aggregates Section B (Portfolio Item Manager) and Section C (Creator Bio-Stack)
 * into a single beautiful dynamic dashboard using vanilla CSS.
 */
export default function Home() {
  const [activeTab, setActiveTab] = useState('biostack');

  return (
    <main className="app-container">
      {/* Header Section */}
      <header className="header">
        <h1>Creator Portfolio Hub</h1>
        <p>Design and build your digital identity dynamically</p>
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <button
          onClick={() => setActiveTab('biostack')}
          className={`tab-btn ${activeTab === 'biostack' ? 'active' : ''}`}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🔗 Creator Bio-Stack
          </span>
        </button>
        <button
          onClick={() => setActiveTab('portfolio')}
          className={`tab-btn ${activeTab === 'portfolio' ? 'active' : ''}`}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            💼 Portfolio Manager
          </span>
        </button>
      </nav>

      {/* Active Section Content */}
      <div style={{ marginTop: '1rem' }}>
        {activeTab === 'biostack' ? (
          <div className="fade-in">
            <div style={{ textAlign: 'center', marginBottom: '2rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Creator "Bio-Stack" Builder</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Manage your name, bio, and digital identity links dynamically using **GraphQL Queries & Mutations**. 
                Data updates reflect instantly on the simulated smartphone mockup.
              </p>
            </div>
            <BioStack />
          </div>
        ) : (
          <div className="fade-in">
            <div style={{ textAlign: 'center', marginBottom: '2rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Portfolio Item Manager</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Add your projects, view them in a responsive CSS Grid layout, and persist details inside 
                your browser's local storage.
              </p>
            </div>
            <PortfolioManager />
          </div>
        )}
      </div>
    </main>
  );
}
