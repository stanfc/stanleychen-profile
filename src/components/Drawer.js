import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import LanguageToggle from './LanguageToggle';

const Drawer = ({ isOpen, onClose, currentLang, onLanguageChange }) => {
  const content = {
    zh: {
      title: "陳璿修",
      subtitle: "個人作品集",
      about: "關於我",
      transcript: "成績單",
      portfolio: "作品集",
      heist: "畢業大逃殺",
    },
    en: {
      title: "Shuan-Shaw Chen",
      subtitle: "Personal Portfolio",
      about: "About Me",
      transcript: "Transcript",
      portfolio: "Portfolio",
      heist: "Graduation Battle Royale",
    },
  };
  const t = content[currentLang];

  const links = [
    { to: '/', icon: 'user', label: t.about, end: true },
    { to: '/transcript', icon: 'file', label: t.transcript },
    { to: '/portfolio', icon: 'grid', label: t.portfolio },
    { to: '/heist', icon: 'gamepad', label: t.heist },
  ];

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <nav className={`drawer ${isOpen ? 'active' : ''}`} id="drawer">
        <div className="drawer-header">
          <div className="drawer-title">{t.title}</div>
          <div className="drawer-subtitle">{t.subtitle}</div>
        </div>

        <ul className="drawer-nav">
          {links.map((l) => (
            <li key={l.to} className="drawer-nav-item">
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) => "drawer-nav-link" + (isActive ? " active" : "")}
                onClick={onClose}
              >
                <Icon name={l.icon} size={18} className="drawer-nav-icon" />
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {onLanguageChange && (
          <LanguageToggle
            className="in-drawer"
            currentLang={currentLang}
            onLanguageChange={onLanguageChange}
          />
        )}
      </nav>
    </>
  );
};

export default Drawer;
