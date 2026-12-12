const badgeTone = {
  Popular: 'sky', Versatile: 'green', Fast: 'orange', 'SSR / Edge': 'violet', Standard: 'green',
  'Top SQL': 'sky', Cache: 'red', Ubiquitous: 'amber', Essential: 'sky', Robust: 'sky',
  Modern: 'teal', Containers: 'sky',
}

export default function TechCard({ tech, added, onAdd }) {
  const { name, category, description, icon, rating, difficulty, badge } = tech

  return (
    <article className={`card ${added ? 'card-added' : ''}`}>
      <div className="card-top">
        <img
          src={icon}
          alt={`${name} logo`}
          className="card-icon"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/logo.svg'
          }}
        />
        <span className={`badge tone-${badgeTone[badge] || 'sky'}`}>{badge}</span>
      </div>
      <h3>{name}</h3>
      <p className="card-desc">{description}</p>
      <div className="card-meta">
        <span className="chip">{category}</span>
        <span className="difficulty">{difficulty}</span>
        <span className="rating"><span className="star">★</span> {rating.toFixed(1)}</span>
      </div>
      <button
        className={`btn btn-primary btn-block ${added ? 'is-added' : ''}`}
        disabled={added}
        onClick={() => onAdd(tech)}
      >
        {added ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </article>
  )
}