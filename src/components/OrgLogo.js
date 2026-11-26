import React from 'react';
import maiagentIcon from '../assets/brands/maiagent-icon.svg';
import traiIcon from '../assets/brands/trai-icon.png';

// Organization logos, matched by name so the data files stay plain text.
const ORG_LOGOS = [
  { match: /maiagent|思邁/i, src: maiagentIcon, alt: 'MaiAgent' },
  { match: /trai/i, src: traiIcon, alt: 'TRAI Lab', className: 'org-logo--stamp' },
];

export const logoFor = (name = '') => ORG_LOGOS.find((l) => l.match.test(name));

const OrgLogo = ({ name }) => {
  const logo = logoFor(name);
  if (!logo) return null;
  return (
    <img
      className={`company-logo ${logo.className || ''}`.trim()}
      src={logo.src}
      alt={logo.alt}
    />
  );
};

export default OrgLogo;
