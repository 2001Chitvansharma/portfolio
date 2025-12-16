import React from "react";
import "./ImageCard.css";
import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiReact,
  SiJsonwebtokens,
  SiDocker,
} from "react-icons/si";

const ImageCard = () => {
  const cards = [
    {
      title: "Node.js APIs",
      desc: "Scalable backend services with Node.js",
      icon: <SiNodedotjs />,
    },
    {
      title: "Express.js",
      desc: "Fast and secure RESTful APIs",
      icon: <SiExpress />,
    },
    {
      title: "React UI",
      desc: "Modern and responsive user interfaces",
      icon: <SiReact />,
    },
    {
      title: "MongoDB",
      desc: "Efficient NoSQL database architecture",
      icon: <SiMongodb />,
    },
    {
      title: "Authentication",
      desc: "JWT-based auth & role access control",
      icon: <SiJsonwebtokens />,
    },
    {
      title: "Deployment",
      desc: "Docker & cloud-based deployments",
      icon: <SiDocker />,
    },
  ];

  return (
    <section className="services-section">
      {/* Title */}
      <h2 className="services-title">
        My <span>Services</span>
      </h2>

      {/* Animated Line */}
      <div className="title-line"></div>

      {/* Description */}
      <p className="services-desc">
        I build <span className="highlight">scalable</span>,{" "}
        <span className="highlight">secure</span>, and{" "}
        <span className="highlight">high-performance</span>{" "}
        <span className="highlight">MERN stack</span> applications using
        industry-standard technologies.
      </p>

      {/* Cards */}
      <div className="card-grid">
        {cards.map((card, index) => (
          <div className="image-card" key={index}>
            <div className="card-icon">{card.icon}</div>

            <div className="card-content">
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageCard;


