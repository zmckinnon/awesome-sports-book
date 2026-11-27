function Spark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 1.5l4.3 16.3L44.5 12 32.7 24l13.8 9.4-17.1-2.8L24 46.5l-5.4-15.9-17.1 2.8L15.3 24 3.5 12l16.2 5.8L24 1.5z" />
    </svg>
  )
}

function App() {
  return (
    <main className="coming-soon">
      <header className="site-header">
        <div className="home-square">HOME</div>
        <img src="/logo-mark.svg" alt="" />
        <p>For people who love the game</p>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div className="court-lines" aria-hidden="true"><span /></div>
        <Spark className="spark spark--orange" />
        <Spark className="spark spark--green" />

        <div className="coming-soon-sticker">
          <span>Coming</span>
          <strong>Soon!</strong>
        </div>

        <img
          className="brand-logo"
          src="/logo-sports.jpg"
          alt="Awesome Sports Book"
        />
        <h1 id="page-title" className="visually-hidden">Awesome Sports Book</h1>

        <p className="tagline">
          Big games. Great books. <em>Awesome stories.</em>
        </p>
        <p className="intro">
          A new home for the sports books you can't stop talking about.
        </p>

        <div className="sports-items" aria-hidden="true">
          <img src="/football.jpg" alt="" />
          <img src="/baseball.jpg" alt="" />
          <img src="/golf.jpg" alt="" />
          <img src="/soccer.jpg" alt="" />
          <img src="/hockey.jpg" alt="" />
          <img src="/arrow.svg" alt="" />
        </div>
      </section>

      <footer className="site-footer">
        <p>awesomesportsbook.com</p>
        <span aria-hidden="true">✦</span>
        <p>Est. 2026</p>
      </footer>
    </main>
  )
}

export default App
