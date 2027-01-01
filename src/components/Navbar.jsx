function Navbar() {
  return (
    <nav className="navbar">
      <h2>SkillBridge</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/about">About</a>
        <a href="/login">Login</a>
      </div>

      <button className="login-btn">Get Started</button>
    </nav>
  )
}

export default Navbar