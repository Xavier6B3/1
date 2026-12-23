import { Link } from "react-router"
import "./Hero.css"
import heroAvatar from "../../assets/hero-avatar.png"

const Hero = () => {
  return (
    <header className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">I&apos;m passionate about Web Development</h1>
          <p className="hero__description">
            I am a proactive individual, passionate about teamwork and eager to
            learn and apply the latest technologies to build innovative solutions.
          </p>

          <div className="hero__actions">
            <Link to="/login" className="btn btn__primary hero__btn-login">
              Login
            </Link>
            <a href="#projects" className="btn btn__outline hero__btn-cv">
              curriculum vitae
            </a>
          </div>
        </div>

        <figure className="hero__figure">
          <img src={heroAvatar} alt="Developer Avatar" />
        </figure>
      </div>
    </header>
  )
}

export default Hero
