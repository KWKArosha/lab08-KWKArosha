import './App.css'

function Greeting() {
  return (
    <section className="greeting" id="home">
      <p className="eyebrow">Exercise 01</p>
      <h1>Hello World!</h1>
      <p>
        Welcome to the SE3040 React JS lab project built with reusable React
        components.
      </p>
    </section>
  )
}

function NavBar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#home">
        Lab 08
      </a>
      <ul>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#offer">Offer</a>
        </li>
        <li>
          <a href="#reviews">Reviews</a>
        </li>
      </ul>
    </nav>
  )
}

function Button({ children, size = 'medium', variant = 'primary' }) {
  return (
    <button className={`button button-${variant} button-${size}`} type="button">
      {children}
    </button>
  )
}

function Banner() {
  return (
    <section className="banner" id="offer">
      <div>
        <p className="eyebrow">Exercise 03</p>
        <h2>Start building component-based interfaces today.</h2>
        <p>
          This promotional banner uses a background color, a short message, and
          a call-to-action button.
        </p>
      </div>
      <Button size="large">Get Started</Button>
    </section>
  )
}

function Card({ image, title, description }) {
  return (
    <article className="card">
      <img src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <Button variant="secondary" size="small">
          View Details
        </Button>
      </div>
    </article>
  )
}

function Testimonial({ quote, name, photo }) {
  return (
    <figure className="testimonial">
      <img src={photo} alt={name} />
      <blockquote>{quote}</blockquote>
      <figcaption>{name}</figcaption>
    </figure>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>Copyright 2026 SE3040 React Lab. All rights reserved.</p>
      <ul>
        <li>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="https://x.com/" target="_blank" rel="noreferrer">
            X
          </a>
        </li>
      </ul>
    </footer>
  )
}

const services = [
  {
    title: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    description:
      'Clean layouts and responsive pages for modern web applications.',
  },
  {
    title: 'React Development',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    description:
      'Reusable components that make the interface easier to maintain.',
  },
  {
    title: 'UI Testing',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    description:
      'Simple checks to improve confidence before sharing the project.',
  },
]

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Greeting />
        <Banner />

        <section className="section" id="services">
          <p className="eyebrow">Cards and Buttons</p>
          <h2>Services</h2>
          <div className="card-grid">
            {services.map((service) => (
              <Card key={service.title} {...service} />
            ))}
          </div>
        </section>

        <section className="section review-section" id="reviews">
          <p className="eyebrow">Testimonial</p>
          <h2>What customers say</h2>
          <Testimonial
            name="Nethmi Fernando"
            photo="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
            quote="This React lab project clearly shows how separate components can work together in one simple app."
          />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
