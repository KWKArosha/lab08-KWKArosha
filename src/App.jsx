import './App.css'
import Banner from './components/Banner'
import Card from './components/Card'
import Footer from './components/Footer'
import Greeting from './components/Greeting'
import NavBar from './components/NavBar'
import Testimonial from './components/Testimonial'
import customerPhoto from './assets/customer-photo.svg'
import services from './data/services'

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
            photo={customerPhoto}
            quote="This React lab project clearly shows how separate components can work together in one simple app."
          />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
