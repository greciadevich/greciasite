import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-header">
        <p>EXPLORE MY</p>
        <h2>Experience</h2>
      </div>

      <div className="experience-cards">
        <div className="exp-card">
          <h3>
            FrontEnd Development <span className="icon">🌐</span>
          </h3>
          <ul className="skills-list">
            <li>🧱 HTML5</li>
            <li>🎨 CSS3</li>
            <li>⚡ JavaScript</li>
            <li>⚛️ React</li>
            <li>🅱️ Bootstrap</li>
            <li>🎨 Canva / Figma</li>
            <li>💅 Sass</li>
          </ul>
        </div>

        <div className="exp-card">
          <h3>
            BackEnd Development <span className="icon">⚙️</span>
          </h3>
          <ul className="skills-list">
            <li>🟢 Node.js</li>
            <li>🐬 MySQL</li>
            <li>🐘 PHP</li>
            <li>🚀 Express</li>
            <li>🖥️ WordPress</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
