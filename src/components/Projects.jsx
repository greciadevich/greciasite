import React from 'react';
import './Projects.css';

// ✅ Import your images from src/assets/images
import fatima1 from '../assets/images/fatima-1.png';
import fotoNovedades from '../assets/images/foto-novedades.png';
import petSocial from '../assets/images/pet-social.png';

const projects = [
  {
    title: 'Actress Portfolio',
    image: fatima1,
    version01: 'https://genesisfatima.com/version01',
    demo: 'https://genesisfatima.com/'
  },
  {
    title: 'Basket&Bytes Ecommerce',
    image: fotoNovedades,
    github: 'https://github.com/your-repo2',
    demo: 'https://your-demo2.com'
  },
  {
    title: 'Pet Social Network',
    image: petSocial,
    github: 'https://github.com/your-repo3',
    demo: 'https://your-demo3.com'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <p>Browse My Recent</p>
        <h2>Projects</h2>
      </div>

      <div className="project-cards">
        {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <img src={proj.image} alt={proj.title} className="project-img" />
            <h3 className="project-title">
              Project<br />{proj.title}
            </h3>

            <div className="project-buttons">
              {proj.version01 ? (
                <a
                  href={proj.version01}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark"
                >
                  Version 01
                </a>
              ) : (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark"
                >
                  GitHub
                </a>
              )}
              <a
                href={proj.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
