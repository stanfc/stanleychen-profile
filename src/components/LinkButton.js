import React from 'react';
import Icon from './Icon';

// Picks a line icon from the destination so data files only need plain labels.
export const iconForUrl = (url = '') => {
  const u = url.toLowerCase();
  if (u.includes('youtube.com') || u.includes('youtu.be') || u.includes('vimeo.com')) return 'play';
  if (u.includes('github.com')) return 'github';
  if (u.includes('openreview.net') || u.includes('arxiv.org') || u.includes('drive.google.com') || u.endsWith('.pdf')) return 'file';
  return 'external';
};

const LinkButton = ({ href, children, icon }) => (
  <a className="link-button" href={href} target="_blank" rel="noopener noreferrer">
    <Icon name={icon || iconForUrl(href)} size={14} />
    {children}
  </a>
);

export default LinkButton;
