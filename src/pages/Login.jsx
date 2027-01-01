import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  return (
    <>
      <Navbar />

      <section className="about">
        <h2>Welcome Back!</h2>

        <p>Login to continue your SkillBridge journey.</p>

        <div className="card" style={{ maxWidth: '400px', margin: '30px auto' }}>
          <form>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{ width: '100%', padding: '12px', margin: '15px 0' }}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              style={{ width: '100%', padding: '12px', margin: '15px 0' }}
            />

            <button type="button" className="primary-btn">
              Login
            </button>
          </form>

          <p style={{ marginTop: '20px' }}>
            Don't have an account? Sign up
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Login