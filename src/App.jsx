import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import './App.css';

export default function App() {
  return (
    <main className="page-wrap">
      <section id="hero" className="section"><Hero /></section>
      <section id="about" className="section"><About /></section>
      <section id="experience" className="section"><Experience /></section>
      <section id="projects" className="section"><Projects /></section>
      <section id="contact" className="section"><Contact /></section>
    </main>
  );
}