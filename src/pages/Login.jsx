import { Link } from "react-router"
import "./Login.css"
import loginBg from "../assets/login-bg.png"
import iconArrowBack from "../assets/icon-arrow-back.svg"

const Login = () => {
  return (
    <main className="login-page">
      <figure className="login__image">
        <img src={loginBg} alt="Developer login screen" />
      </figure>

      <section className="login__panel">
        <Link to="/" className="login__back" aria-label="Back to Landing">
          <img src={iconArrowBack} alt="Back" />
        </Link>

        <div className="login__container">
          <h1 className="login__title">Welcome</h1>

          <form className="login__form">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="login__input"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="login__input"
              required
            />

            <a href="#" className="login__forgot">
              Forgot your password
            </a>

            <div className="login__actions">
              <button type="submit" className="login__btn">
                Login
              </button>
              <button type="button" className="login__btn">
                Register
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Login
