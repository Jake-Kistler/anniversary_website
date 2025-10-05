import PinnedHero from './components/PinnedHero.jsx'
import RevealSection from './components/RevealSection.jsx'

export default function App() {
  const memories = [
    { title: "The Day We Met", text: "Everything felt brighter after you smiled at me.", image: "first_meet.jpg" },
    { title: "First Trip", text: "We got lost twice and laughed the whole way.", image: "first_trip.jpg" },
    { title: "Our Song", text: "Late-night drives and that chorus on repeat.", image: "our_song.jpg" }
  ]

  return (
    <>
      <PinnedHero />
      {memories.map((m, i) =>
        <RevealSection key={i} {...m} flipped={(i % 2) === 1} />
      )}
      <section className="section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center' }}>
            <h2>Here’s to many more 🥂</h2>
            <p className="muted" style={{ marginTop: 8 }}>
              Built with React + GSAP by someone who is very in love.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
