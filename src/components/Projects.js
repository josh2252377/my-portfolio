import React from "react";

function Projects() {
  const projectList = [
    { title: "To-Do App", desc: "Simple CRUD app with localStorage", link: "#" },
    { title: "Weather App", desc: "Fetch live weather using API", link: "#" },
    { title: "Portfolio", desc: "This my website", link: "#" },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((p, index) => (
          <div key={index} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} className="btn">View</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
