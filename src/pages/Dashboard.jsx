import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  return (
    <>
      <Navbar />

      <section className="about">
        <h2>Student Dashboard</h2>

        <p>Track your skills, learning progress and career development.</p>

        <div className="feature-container">
          <div className="card">
            <h3>12</h3>
            <p>Skills Identified</p>
          </div>

          <div className="card">
            <h3>5</h3>
            <p>Skills to Improve</p>
          </div>

          <div className="card">
            <h3>60%</h3>
            <p>Learning Progress</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Dashboard