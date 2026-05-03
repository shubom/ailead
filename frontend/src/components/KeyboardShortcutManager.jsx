import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const KeyboardShortcutManager = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd+K or Ctrl+K for Search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]');
        if (searchInput) searchInput.focus();
      }

      // Alt+D for Dashboard
      if (e.altKey && e.key === 'd') {
        navigate('/');
      }

      // Alt+P for Pipeline
      if (e.altKey && e.key === 'p') {
        navigate('/deals');
      }

      // Alt+I for Intelligence
      if (e.altKey && e.key === 'i') {
        navigate('/intelligence');
      }

      // Alt+S for Settings
      if (e.altKey && e.key === 's') {
        navigate('/settings');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return null; // This is a logic-only component
};

export default KeyboardShortcutManager;
