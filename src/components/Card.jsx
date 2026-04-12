import Button from './Button'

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

export default Card
