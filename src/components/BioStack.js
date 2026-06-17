import React, { useState, useEffect } from 'react';
import Input from './atoms/Input';
import Textarea from './atoms/Textarea';
import Button from './atoms/Button';
import MobileShell from './layout/MobileShell';

// GraphQL Queries and Mutations
const GET_BIO_STACK_DATA = `
  query GetBioStackData {
    getProfile {
      name
      bio
    }
    getLinks {
      id
      title
      url
    }
  }
`;

const UPDATE_PROFILE = `
  mutation UpdateProfile($name: String!, $bio: String!) {
    updateProfile(name: $name, bio: $bio) {
      name
      bio
    }
  }
`;

const ADD_LINK = `
  mutation AddLink($title: String!, $url: String!) {
    addLink(title: $title, url: $url) {
      id
      title
      url
    }
  }
`;

const DELETE_LINK = `
  mutation DeleteLink($id: ID!) {
    deleteLink(id: $id)
  }
`;

const CLEAR_LINKS = `
  mutation ClearLinks {
    clearLinks
  }
`;

// Helper for GraphQL Fetch requests
const fetchGraphQL = async (query, variables = {}) => {
  const res = await fetch('/api/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });
  
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  
  const json = await res.json();
  if (json.errors) {
    throw new Error(json.errors[0].message);
  }
  return json.data;
};

// URL validation helper
const isValidUrl = (urlString) => {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (_) {
    return false;
  }
};

export default function BioStack() {
  // State variables for profile and links
  const [profile, setProfile] = useState({ name: '', bio: '' });
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // Form states for profile edits
  const [profileName, setProfileName] = useState('');
  const [profileBio, setProfileBio] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Form states for adding links
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkErrors, setLinkErrors] = useState({});
  const [isAddingLink, setIsAddingLink] = useState(false);

  // 1. Initial Data Fetching & localStorage Integration
  useEffect(() => {
    // Try to load cached data from localStorage first for instantaneous UI rendering
    const cachedProfile = localStorage.getItem('biostack_profile');
    const cachedLinks = localStorage.getItem('biostack_links');
    
    if (cachedProfile && cachedLinks) {
      const parsedProfile = JSON.parse(cachedProfile);
      const parsedLinks = JSON.parse(cachedLinks);
      setProfile(parsedProfile);
      setProfileName(parsedProfile.name);
      setProfileBio(parsedProfile.bio);
      setLinks(parsedLinks);
      setIsLoading(false);
    }

    // Always fetch latest data from GraphQL API to update state and refresh cache
    const fetchData = async () => {
      try {
        const data = await fetchGraphQL(GET_BIO_STACK_DATA);
        
        setProfile(data.getProfile);
        setProfileName(data.getProfile.name);
        setProfileBio(data.getProfile.bio);
        setLinks(data.getLinks);
        
        // Cache to localStorage
        localStorage.setItem('biostack_profile', JSON.stringify(data.getProfile));
        localStorage.setItem('biostack_links', JSON.stringify(data.getLinks));
      } catch (err) {
        console.error('GraphQL Fetch Error:', err);
        setErrorMessage('Failed to fetch from GraphQL backend. Showing local cache.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // 2. Update Profile Mutation
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!profileName.trim()) {
      alert('Name is required');
      return;
    }
    
    setIsUpdatingProfile(true);
    try {
      const data = await fetchGraphQL(UPDATE_PROFILE, {
        name: profileName.trim(),
        bio: profileBio.trim(),
      });
      
      const updatedProfile = data.updateProfile;
      setProfile(updatedProfile);
      localStorage.setItem('biostack_profile', JSON.stringify(updatedProfile));
      alert('Profile updated successfully!');
    } catch (err) {
      alert(`Error updating profile: ${err.message}`);
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // 3. Add Link Mutation
  const handleAddLink = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!linkTitle.trim()) {
      errors.title = 'Title is required';
    }
    if (!linkUrl.trim()) {
      errors.url = 'URL is required';
    } else if (!isValidUrl(linkUrl.trim())) {
      errors.url = 'Must be a valid URL starting with http:// or https://';
    }

    if (Object.keys(errors).length > 0) {
      setLinkErrors(errors);
      return;
    }

    setIsAddingLink(true);
    try {
      const data = await fetchGraphQL(ADD_LINK, {
        title: linkTitle.trim(),
        url: linkUrl.trim(),
      });
      
      const newLinks = [...links, data.addLink];
      setLinks(newLinks);
      localStorage.setItem('biostack_links', JSON.stringify(newLinks));
      
      // Reset Link form
      setLinkTitle('');
      setLinkUrl('');
      setLinkErrors({});
    } catch (err) {
      alert(`Error adding link: ${err.message}`);
    } finally {
      setIsAddingLink(false);
    }
  };

  // 4. Delete Link Mutation
  const handleDeleteLink = async (id) => {
    if (!confirm('Are you sure you want to delete this link?')) return;
    
    try {
      const data = await fetchGraphQL(DELETE_LINK, { id });
      if (data.deleteLink) {
        const updatedLinks = links.filter((l) => l.id !== id);
        setLinks(updatedLinks);
        localStorage.setItem('biostack_links', JSON.stringify(updatedLinks));
      }
    } catch (err) {
      alert(`Error deleting link: ${err.message}`);
    }
  };

  // 5. Clear All Links Mutation
  const handleClearLinks = async () => {
    if (!confirm('Are you sure you want to delete ALL links?')) return;
    
    try {
      const data = await fetchGraphQL(CLEAR_LINKS);
      if (data.clearLinks) {
        setLinks([]);
        localStorage.setItem('biostack_links', JSON.stringify([]));
      }
    } catch (err) {
      alert(`Error clearing links: ${err.message}`);
    }
  };

  if (isLoading && profile.name === '') {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✨</div>
        <p>Loading Bio-Stack...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-grid">
      {/* Left Column: GraphQL Admin forms */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Profile Settings Card */}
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
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Edit Profile Details
          </div>

          {errorMessage && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'hsl(0, 85%, 65%)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleUpdateProfile}>
            <Input
              id="bio-profile-name"
              label="Display Name"
              type="text"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="Your full name or handle"
            />
            <Textarea
              id="bio-profile-bio"
              label="Biography"
              value={profileBio}
              onChange={(e) => setProfileBio(e.target.value)}
              placeholder="Write a short bio about what you do..."
            />
            <Button type="submit" disabled={isUpdatingProfile}>
              {isUpdatingProfile ? 'Saving...' : 'Update Details (Mutation)'}
            </Button>
          </form>
        </section>

        {/* Links Manager Card */}
        <section className="glass-card fade-in">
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
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              Manage Digital Links
            </div>
            <span className="badge-count">{links.length}</span>
          </div>

          {/* Add Link Sub-form */}
          <form onSubmit={handleAddLink} style={{ marginBottom: '1.5rem' }}>
            <Input
              id="bio-link-title"
              label="Link Title"
              type="text"
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="e.g. Follow on Twitter"
              error={linkErrors.title}
            />
            <Input
              id="bio-link-url"
              label="Validated Destination URL"
              type="text"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="e.g. https://twitter.com/myusername"
              error={linkErrors.url}
            />
            <Button type="submit" variant="secondary" disabled={isAddingLink}>
              {isAddingLink ? 'Adding...' : 'Add Link to Stack'}
            </Button>
          </form>

          {/* Existing Links List */}
          {links.length > 0 && (
            <>
              <div className="section-divider"></div>
              <h4 className="form-label" style={{ marginBottom: '0.75rem' }}>Active Links</h4>
              <div className="bio-manager-list">
                {links.map((link) => (
                  <div key={link.id} className="manager-item fade-in">
                    <div className="manager-item-info">
                      <span className="manager-item-title">{link.title}</span>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="manager-item-url">
                        {link.url}
                      </a>
                    </div>
                    <button
                      onClick={() => handleDeleteLink(link.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'hsl(0, 85%, 65%)',
                        cursor: 'pointer',
                        padding: '0.25rem'
                      }}
                      title="Delete Link"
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
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleClearLinks}
                className="btn btn-danger btn-action-sm"
                style={{ marginTop: '1.25rem', width: '100%' }}
              >
                Clear All Links
              </button>
            </>
          )}
        </section>
      </div>

      {/* Right Column: Live Mobile-First Preview */}
      <div>
        <h3 className="form-label" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          Live Device View (Mobile-First Shell)
        </h3>
        <MobileShell profile={profile} links={links} />
      </div>

    </div>
  );
}
