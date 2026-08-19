function Projects() {

  const projects = [
    {
      title: "Portfolio website",
      description:
        "A simple portfolio website created to introduce me.",
      technologies: ["React", "CSS", "JavaScript"]
    },

  ];

  return (
    <section className="page">

      <div className="section-title">
        <p>MY WORK</p>
        <h1>Projects</h1>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-number">
              0{index + 1}
            </div>

            <h2>{project.title}</h2>

            <p>
              {project.description}
            </p>

            <div className="technologies">

              {project.technologies.map(
                (tech, techIndex) => (
                  <span key={techIndex}>
                    {tech}
                  </span>
                )
              )}

            </div>

          <a href="https://github.com/ajay17pwr-hub/portfolio.git"> <button className="project-btn">
              View Project →
            </button> </a> 

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
