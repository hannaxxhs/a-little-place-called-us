
import './Memories.css'

const memories = [
  {
    id: 1,
    image: '/images/memory-1.jpg',
    title: 'My favorite smile',
    caption: 'A moment I wish I could keep forever.'
  },
  {
    id: 2,
    image: '/images/memory-2.jpg',
    title: 'Just us',
    caption: 'My favorite place will always be beside you.'
  },
  {
    id: 3,
    image: '/images/memory-3.jpg',
    title: 'Little happiness',
    caption: 'You make even ordinary days special.'
  },
  {
    id: 4,
    image: '/images/memory-4.jpg',
    title: 'More memories',
    caption: 'And so many more moments to come.'
  }
]

function Memories() {
  return (
    <section className="memories-section" id="memories">
      <div className="memories-heading">
        <p className="eyebrow">LITTLE PIECES OF FOREVER</p>

        <h2>
          Our <em>memories</em>
        </h2>

        <p>
          Every picture holds a feeling I wish I could relive.
        </p>
      </div>

      <div className="memories-grid">
        {memories.map((memory, index) => (
          <article
            className={`memory-card memory-${index + 1}`}
            key={memory.id}
          >
            <div className="memory-photo">
              <div className="photo-placeholder">
                <span>♡</span>
                <small>our little moment</small>
              </div>

              <img
                src={memory.image}
                alt={memory.title}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
            </div>

            <h3>{memory.title}</h3>
            <p>{memory.caption}</p>
          </article>
        ))}
      </div>

      <p className="memories-footer">
        collected with love, remembered forever ♡
      </p>
    </section>
  )
}

export default Memories
