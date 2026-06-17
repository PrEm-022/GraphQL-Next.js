import React from 'react';

/**
 * MobileShell Layout Component
 * Provides a mobile phone frame simulation for displaying the digital identity stack.
 */
export default function MobileShell({ profile, links }) {
  const { name, bio } = profile || { name: 'Name', bio: 'Bio description' };
  
  // Helper to extract first character of name for avatar logo
  const avatarLetter = name ? name.charAt(0) : '?';

  return (
    <div className="mobile-shell-container fade-in">
      <div className="mobile-phone-frame">
        <div className="mobile-content">
          {/* Avatar Circle */}
          <div className="bio-avatar">
            {avatarLetter}
          </div>

          {/* Profile Details */}
          <h2 className="bio-name">{name || 'Unnamed Creator'}</h2>
          <p className="bio-description">{bio || 'No bio description provided.'}</p>

          {/* Social Links List */}
          <div className="bio-links-container">
            {links && links.length > 0 ? (
              links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-link-item"
                >
                  <span className="bio-link-title">{link.title}</span>
                  <span className="bio-link-arrow">→</span>
                </a>
              ))
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '2rem 1rem',
                  color: 'var(--text-dim)',
                  fontSize: '0.85rem',
                  border: '1px dashed rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.01)'
                }}
              >
                No active links listed. Add one below to get started!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
