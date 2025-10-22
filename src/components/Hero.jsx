import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import './Hero.css';

import logo from '../assets/images/logogrecia.png';
import face1 from '../assets/images/face1.png';
import face2 from '../assets/images/face2.png';
import face3 from '../assets/images/face3.png';
import linkedin from '../assets/images/linkedin.png';
import github from '../assets/images/github.png';

const Hero = () => {
  return (
    <>
      <Navbar bg="black" variant="dark" expand="lg" fixed="top" className="nav-bordered custom-navbar">
        <div className="nav-inner">
          <Navbar.Brand href="#inicio">
            <img src={logo} alt="Grecia logo" className="logo-img" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar" className="justify-content-end">
            <Nav>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#experience">Experience</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </div>
      </Navbar>

      <section id="inicio" className="hero-section">
        <div className="section-wrapper">
          <div className="hero-left">
            <img src={face1} alt="Blurred Left" className="hero-photo blur-img left-img" />
            <div className="main-img-wrapper">
              <img src={face2} alt="Main portrait" className="main-img" />
            </div>
            <img src={face3} alt="Blurred Right" className="hero-photo blur-img right-img" />
          </div>
          <div className="hero-right">
            <p className="intro-label">
              * Hello, I’m <span className="intro-name">Grecia</span>
            </p>
            <span className="intro-role">Web developer who loves crafting experiences that feel as good as they look. Based in Valladolid, Spain, but building for the world.</span>

            <div className="hero-buttons">
              <Button className="get-in-touch-btn" variant="dark" as="a" href="#contact">
                <span className="btn-text">Get in Touch</span>
                <span className="arrow-container">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </Button>

              <div className="hero-social">
                <a href="https://www.linkedin.com/in/greciadevich/" target="_blank" rel="noreferrer">
                  <img src={linkedin} alt="LinkedIn" className="social-icon" />
                </a>
                <a href="https://github.com/greciadevich" target="_blank" rel="noreferrer">
                  <img src={github} alt="GitHub" className="social-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
