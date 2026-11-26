import React from 'react';
import profileImage from '../assets/profile_image.jpg';
import Icon from './Icon';

const Header = ({ currentLang }) => {
  const content = {
    zh: {
      name: "陳璿修",
      title: "台大資工碩士生 | 電腦視覺研究者 | 生成式 AI 工程師",
      location: "臺北市，臺灣"
    },
    en: {
      name: "陳璿修 Shuan-Shaw Chen",
      title: "NTU CS M.S. Student | Computer Vision Researcher | Generative AI Engineer",
      location: "Taipei, Taiwan"
    }
  };

  return (
    <header className="header">
      <img 
        src={profileImage}
        alt="Profile" 
        className="profile-img"
        loading="eager"
        decoding="async"
      />
      <div className="header-text">
        <h1 className="name">{content[currentLang].name}</h1>
        <p className="title">{content[currentLang].title}</p>
      </div>
      <div className="contact-info">
        <div className="contact-item">
          <Icon name="mail" size={16} />
          <a 
            href="mailto:bestshaw5@gmail.com" 
            className="email-link"
          >
            bestshaw5@gmail.com
          </a>
        </div>
        <div className="contact-item">
          <Icon name="phone" size={16} />
          <a 
            href="tel:+886910353302" 
            className="phone-link"
          >
            +886 910-353-302
          </a>
        </div>
        <div className="contact-item">
          <Icon name="pin" size={16} />
          <span>{content[currentLang].location}</span>
        </div>
        <div className="contact-item">
          <Icon name="github" size={16} />
          <a 
            href="https://github.com/stanfc" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
          >
            github.com/stanfc
          </a>
        </div>
        <div className="contact-item">
          <Icon name="linkedin" size={16} />
          <a 
            href="https://www.linkedin.com/in/shuanshaw-chen" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
          >
            linkedin.com/in/shuanshaw-chen
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header; 