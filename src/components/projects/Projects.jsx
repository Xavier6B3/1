import "./Projects.css"
import projectOne from "../../assets/project-one.png"
import projectTwo from "../../assets/project-two.png"
import projectThree from "../../assets/project-three.png"

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects__container">
        <h2 className="projects__heading">Projects</h2>
        <p className="projects__subtitle">
          A complete list of my featured projects built with the latest technologies.
        </p>

        <div className="projects__grid">
          <article className="project__card">
            <figure className="project__figure">
              <img src={projectOne} alt="Project - One" />
            </figure>
            <div className="project__body">
              <span className="project__badge">Frontend</span>
              <h3 className="project__title">Project - One</h3>
              <p className="project__description">
                Some quick example text to build on the card title and make up the
                bulk of the card&apos;s content.
              </p>
              <div className="project__actions">
                <a href="#" className="project__btn project__btn--repo">
                  Repository
                </a>
                <a href="#" className="project__btn project__btn--demo">
                  Demo
                </a>
              </div>
            </div>
          </article>

          <article className="project__card">
            <figure className="project__figure">
              <img src={projectTwo} alt="Project - Two" />
            </figure>
            <div className="project__body">
              <span className="project__badge">Backend</span>
              <h3 className="project__title">Project - Two</h3>
              <p className="project__description">
                Some quick example text to build on the card title and make up the
                bulk of the card&apos;s content.
              </p>
              <div className="project__actions">
                <a href="#" className="project__btn project__btn--repo">
                  Repository
                </a>
                <a href="#" className="project__btn project__btn--demo">
                  Demo
                </a>
              </div>
            </div>
          </article>

          <article className="project__card">
            <figure className="project__figure">
              <img src={projectThree} alt="Project - Three" />
            </figure>
            <div className="project__body">
              <span className="project__badge">Mobile</span>
              <h3 className="project__title">Project - Three</h3>
              <p className="project__description">
                Some quick example text to build on the card title and make up the
                bulk of the card&apos;s content.
              </p>
              <div className="project__actions">
                <a href="#" className="project__btn project__btn--repo">
                  Repository
                </a>
                <a href="#" className="project__btn project__btn--demo">
                  Demo
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Projects
