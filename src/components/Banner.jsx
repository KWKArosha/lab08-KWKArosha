import Button from './Button'

function Banner() {
  return (
    <section className="banner" id="offer">
      <div>
        <p className="eyebrow">Exercise 03</p>
        <h2>Start building component-based interfaces today.</h2>
        <p>
          This promotional banner uses a background image, a short message, and
          a call-to-action button.
        </p>
      </div>
      <Button size="large">Get Started</Button>
    </section>
  )
}

export default Banner
