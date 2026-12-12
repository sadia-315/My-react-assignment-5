export default function YourStack({ stack, onRemove, onRemoveAll }) {
  return (
    <aside className="stack-panel" aria-label="Your stack">
      <div className="stack-head">
        <h3>Your Stack</h3>
        <p>
          {stack.length === 0
            ? 'No Technology Selected'
            : `${stack.length} Technology Selected`}
        </p>
      </div>

      {stack.length === 0 ? (
        <div className="stack-empty">
          <span aria-hidden="true"></span>
          <p>Your stack is empty.</p>
        </div>
      ) : (
        <>
          <ul className="stack-list">
            {stack.map((item) => (
              <li key={item.id} className="stack-item">
                <img
                  src={item.icon}
                  alt=""
                  onError={(e) => (e.currentTarget.src = '/logo.svg')}
                />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                </div>
                <button
                  aria-label={`Remove ${item.name}`}
                  onClick={() => onRemove(item.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-outline btn-block" onClick={onRemoveAll}>
            Remove All
          </button>
        </>
      )}
    </aside>
  )
}