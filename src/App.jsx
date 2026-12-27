import './App.css'

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>SkillBridge</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-btn">Get Started</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            Build Your Skills.
            <br />
            Shape Your Future.
          </h1>

          <p>
            SkillBridge helps students identify skill gaps,
            explore career opportunities and create personalized
            learning roadmaps with AI-powered guidance.
          </p>

          <button className="primary-btn">
            Explore Opportunities →
          </button>
        </div>
      </section>

      <section className="features" id="features">
        <h2>What SkillBridge Offers</h2>

        <div className="feature-container">
          <div className="card">
            <h3>🎯 Skill Gap Analysis</h3>
            <p>
              Identify missing technical skills and understand
              what you need to improve.
            </p>
          </div>

          <div className="card">
            <h3>🤖 AI Career Guidance</h3>
            <p>
              Discover career opportunities based on your
              interests and current skills.
            </p>
          </div>

          <div className="card">
            <h3>📚 Learning Roadmap</h3>
            <p>
              Get personalized learning recommendations to
              improve your technical knowledge.
            </p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About SkillBridge</h2>
        <p>
          SkillBridge is an AI-assisted platform designed to
          bridge the gap between students' existing skills
          and industry requirements.
        </p>
      </section>

      <footer id="contact">
        <h3>SkillBridge</h3>
        <p>Connecting Skills with Opportunities.</p>
        <p>© 2026 SkillBridge. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App