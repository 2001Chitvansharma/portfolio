import React from 'react';
import './intro.css';

import chi from '../../assets/chitvan sharma.jpeg';
import btnimg from '../../assets/image.png';
import { Link } from 'react-scroll';

const Intro = () => {
  return (
    <section className="intro" id="intro">
      {/* LEFT SIDE — TEXT */}
      <div className="introContent">
        <span className="hello">Hello</span>

        <span className="introtext">
          I'M <span className="introname">Chitvan Sharma</span>
          <br />
          MERN STACK DEVELOPER
        </span>

        <p className="intropara">
          I am skilled and passionate <br /> about my work
        </p>

        {/* HIRE ME → Contact */}
        <Link to="contact" smooth={true} duration={500} offset={-80}>
          <button className="btn">
            <img src={btnimg} alt="hire me" className="btnimg" />
            Hire Me
          </button>
        </Link>
      </div>

      {/* RIGHT SIDE — IMAGE */}
      <img src={chi} alt="profile" className="chi" />
    </section>
  );
};

export default Intro;
