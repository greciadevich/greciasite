import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './About.css';

// ✅ If your image is inside src/assets/images/
import aboutPic from '../assets/images/about-pic.png';

const About = () => {
  return (
    <section className="about-section">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center mb-4 mb-md-0">
            <img src={aboutPic} alt="About" className="about-img" />
          </Col>

          <Col md={6}>
            <p className="section-subtitle">Get To Know More</p>
            <h2 className="section-title">About Me</h2>

            <div className="about-text">
              <p>Hi, thanks for checking out my site!</p>
              <p>
                I am a web developer with a background in tourism and currently expanding my
                knowledge in JavaScript, React, Node.js, and MySQL. I am passionate about
                problem-solving and continuous learning, and I feel most comfortable in collaborative
                environments where I can contribute, learn from others, and grow with every project.
              </p>
              <p>
                My experience in customer service roles has helped me develop key skills such as
                communication, adaptability, and teamwork – qualities I now apply to building
                efficient, functional, and user-focused web applications.
              </p>
              <p>
                Beyond coding, I enjoy staying active and taking care of my well-being. I love
                spinning, which helps me stay consistent and energized, and cooking where I find a
                creative outlet to experiment with new healthy recipes.
              </p>
              <p>
                I am currently looking for a team or project where I can add value with my work,
                continue growing as a developer, and take on challenges that push me to improve every day.
              </p>
            </div>

            <Button
              className="cv-button"
              variant="dark"
              as="a"
              href="/greciasresume.pdf" // ✅ correct path for files in /public
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                className="cv-icon-svg"
                aria-hidden="true"
              >
                <rect x="6" y="4" width="52" height="56" rx="4" ry="4" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="32" cy="16" r="3" fill="currentColor" />
                <path d="M28 22c0-2 4-2 4-2s4 0 4 2v2h-8v-2z" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="30" x2="48" y2="30" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="36" x2="48" y2="36" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="42" x2="48" y2="42" stroke="currentColor" strokeWidth="2" />
                <circle cx="46" cy="52" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M43 52l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              View My Resume
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;