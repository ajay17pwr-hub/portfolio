function Skills() {

  const skills = [
    {
      name: "React.js",
      level: "90%"
    },
    {
      name: "JavaScript",
      level: "85%"
    },
    {
      name: "HTML5",
      level: "95%"
    },
    {
      name: "CSS3",
      level: "90%"
    },
    {
      name: "Node.js",
      level: "75%"
    },
    {
      name: "MongoDB",
      level: "70%"
    },
    {
      name: "Git & GitHub",
      level: "85%"
    },
    {
      name: "REST API",
      level: "80%"
    }
  ];

  return (
    <section className="page">

      <div className="section-title">
        <p>MY SKILLS</p>
        <h1>Technologies I Use</h1>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (

          <div className="skill-card" key={index}>

            <div className="skill-header">
              <h3>{skill.name}</h3>
              <span>{skill.level}</span>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: skill.level }}
              ></div>
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;
