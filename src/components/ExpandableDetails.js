import React from 'react';
import ReactMarkdown from 'react-markdown';
import Icon from './Icon';

// Collapsible markdown block for implementation details.
// Uses native <details>, so it works on touch devices (unlike hover tooltips).
const ExpandableDetails = ({ markdown, currentLang }) => {
  if (!markdown) return null;
  return (
    <details className="expand-details">
      <summary className="link-button">
        <Icon name="chevron" size={14} className="expand-chevron" />
        {currentLang === 'zh' ? '詳細內容' : 'Details'}
      </summary>
      <div className="expand-details-body">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </details>
  );
};

export default ExpandableDetails;
