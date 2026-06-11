function Hero() {
  function handleRegisterClick() {
    const section = document.getElementById('registration')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">Community Event 2026</div>
        <h1 className="hero-title">PAN INDIA RECRUITMENT DRIVE</h1>
        <p className="hero-subtitle">Where Curious Minds Come Together</p>
        <div className="hero-details">
          <span className="hero-detail">📅 4th July 2026</span>
          <span className="hero-detail">📍 Hyderabad</span>
          <span className="hero-detail">📅 20th June 2026</span>
          <span className="hero-detail">📍 Pune</span>
          <span className="hero-detail">📅 27th June 2026</span>
          <span className="hero-detail">📍 Bangalore</span>
        </div>
        <button className="btn-primary" onClick={handleRegisterClick}>
          Register Now
        </button>
      </div>
    </section>
  )
}

export default Hero
