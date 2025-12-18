import React from 'react';
import './skills.css';

import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiExpress } from 'react-icons/si';

const Skills = () => {
  return (
    <section id="skills">
      <div className="skills-container">    
        <div className="skills-header">
          <h1 className="skilltitle">What I do</h1>

          <p className="skilldesc">
            I am a <span className="highlight">MERN Stack Developer</span> who builds
            scalable, user-friendly web applications using{' '}
            <span className="highlight">MongoDB</span>,{' '}
            <span className="highlight">Express.js</span>,{' '}
            <span className="highlight">React.js</span>, and{' '}
            <span className="highlight">Node.js</span>.
            <br />
            I focus on clean UI, reliable APIs, and smooth frontend–backend
            communication.
          </p>
        </div>

        <div className="skillbars">
          <div className="skillbar">
            <FaReact className="skillicon react" />
            <div className="skillbartext">
              <h2>React</h2>
              <p>Dynamic, component-based and responsive user interfaces.</p>
            </div>
          </div>

          <div className="skillbar">
            <SiJavascript className="skillicon js" />
            <div className="skillbartext">
              <h2>JavaScript</h2>
              <p>Interactive, logic-driven and performance-oriented apps.</p>
            </div>
          </div>

          <div className="skillbar">
            <FaNodeJs className="skillicon node" />
            <div className="skillbartext">
              <h2>Node.js</h2>
              <p>Scalable backend services with async architecture.</p>
            </div>
          </div>

          <div className="skillbar">
            <SiMongodb className="skillicon mongo" />
            <div className="skillbartext">
              <h2>MongoDB</h2>
              <p>Flexible NoSQL database design and optimized queries.</p>
            </div>
          </div>

          <div className="skillbar">
            <SiExpress className="skillicon express" />
            <div className="skillbartext">
              <h2>Express.js</h2>
              <p>Secure and clean RESTful APIs with middleware.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
