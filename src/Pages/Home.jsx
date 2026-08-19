import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">

      <div className="home-content">

        <p className="subtitle">
          HELLO, I'M
        </p>

        <h1 style={{color:"white"}}>
          Ajay <span>Kumar H</span>
        </h1>

        <p className="description">
          I build modern, responsive and user-friendly
          web applications using React.js and modern
          web technologies.
        </p>

        <div className="buttons">

          <Link to="/projects" className="btn primary">
            View Projects
          </Link>

          <Link to="/contact" className="btn secondary">
            Contact Me
          </Link>

        </div>

      </div>

      <div className="home-image">
        <div className="profile">
          AJ
        </div>
      </div>

    </section>
  );
}

export default Home;
