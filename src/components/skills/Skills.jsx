import "./Skills.css"
import skillsIllustration from "../../assets/skills-illustration.png"

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills__container">
        <div className="skills__content">
          <h2 className="skills__heading">Skills</h2>

          <ul className="skills__list">
            <li>Problem-solving</li>
            <li>Teamwork</li>
            <li>Effective communication</li>
            <li>Adaptability</li>
            <li>Time management</li>
            <li>Proactivity</li>
          </ul>
        </div>

        <figure className="skills__figure">
          <img src={skillsIllustration} alt="Teamwork and web development skills" />
        </figure>
      </div>
    </section>
  )
}

export default Skills
