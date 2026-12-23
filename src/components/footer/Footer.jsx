import "./Footer.css"

const Footer = () => {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer__container">
        <p className="footer__copy">&copy; All rights reserved</p>

        <ul className="footer__links">
          <li><a href="#home">Home</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Github</a></li>
          <li><a href="#">WhatsApp</a></li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
