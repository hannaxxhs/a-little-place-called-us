
import './App.css'
import Memories from './components/Memories'
import LoveLetter from './components/LoveLetter'
import OurDay from './components/OurDay'

function App() {
  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          a little place called us <span>♡</span>
        </a>

        <div className="nav-links">
          <a href="#memories">memories</a>
          <a href="#letter">love letter</a>
          <a href="#our-day">our day</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            A LITTLE CORNER OF THE WORLD, JUST FOR US
          </p>

          <h1>
            In every version
            <br />
            of life, <em>it's you.</em>
          </h1>

          <p className="description">
            If I could keep one place forever, it would be right here —
            in all the little moments that make us, us.
          </p>

          <a href="#memories" className="hero-button">
            Explore our little world <span>♡</span>
          </a>

          <p className="hero-footer">
            made with love, just for you
          </p>
        </div>

        <div className="hero-decoration">
          <div className="big-heart">♡</div>
          <div className="floating-flower flower-one">✿</div>
          <div className="floating-flower flower-two">✿</div>

          <div className="love-note">
            <span>dear love,</span>
            <p>
              you make
              <br />
              life feel softer.
            </p>
            <small>always yours ♡</small>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro">
        <p className="eyebrow">OUR LITTLE WORLD</p>

        <h2>
          Every moment with you
          <br />
          is a <em>favorite memory.</em>
        </h2>

        <p>And this is just the beginning of our story.</p>
      </section>

      {/* Memories Gallery */}
      <Memories />

      {/* Love Letter */}
      <LoveLetter />

      {/* Our Day */}
      <OurDay />

      {/* Footer */}
      <footer>
        <span>♡</span>
        <p>made with all my love, for you.</p>
      </footer>
    </main>
  )
}

export default App
