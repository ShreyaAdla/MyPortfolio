import React from 'react';
import { Home, Briefcase, FolderOpen, Mail, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  currentPage: 'home' | 'experience' | 'projects' | 'contact';
  setCurrentPage: (page: 'home' | 'experience' | 'projects' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, setIsDark, currentPage, setCurrentPage }) => {
  const navLinks: { id: 'home' | 'experience' | 'projects' | 'contact'; name: string; icon: React.ReactNode }[] = [
    { id: 'home', name: 'Home', icon: <Home size={18} /> },
    { id: 'experience', name: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'projects', name: 'Projects', icon: <FolderOpen size={18} /> },
    { id: 'contact', name: 'Contact', icon: <Mail size={18} /> },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: 'home' | 'experience' | 'projects' | 'contact') => {
    e.preventDefault();
    setCurrentPage(id);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="floating-dock-wrapper">
      <nav className="floating-dock glass-panel">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`dock-link ${currentPage === link.id ? 'dock-link-active' : ''}`}
            onClick={(e) => handleLinkClick(e, link.id)}
            title={link.name}
          >
            {link.icon}
            <span className="dock-link-text">{link.name}</span>
            {currentPage === link.id && <span className="dock-link-dot" />}
          </a>
        ))}
        
        <div className="dock-divider" />
        
        <button
          onClick={() => setIsDark(!isDark)}
          className="dock-theme-toggle"
          aria-label="Toggle Theme"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </div>
  );
};
