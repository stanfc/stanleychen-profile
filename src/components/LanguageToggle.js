import React from 'react';

const LanguageToggle = ({ currentLang, onLanguageChange, className = '' }) => {
  return (
    <div className={`language-toggle ${className}`.trim()} role="group" aria-label="Language">
      <button
        type="button"
        className={`lang-btn ${currentLang === 'zh' ? 'active' : ''}`}
        aria-pressed={currentLang === 'zh'}
        onClick={() => onLanguageChange('zh')}
      >
        中文
      </button>
      <button
        type="button"
        className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
        aria-pressed={currentLang === 'en'}
        onClick={() => onLanguageChange('en')}
      >
        English
      </button>
    </div>
  );
};

export default LanguageToggle;
