import "./Navbar.css"

const Navbar = () => {
  return (
    <div className="navbar" id="home">
      <nav className="navbar__container">
        <a href="#home" className="navbar__logo">
          Portfolio - Web
        </a>

        <ul className="navbar__menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
