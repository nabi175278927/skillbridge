import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Navbar />

      <section className="about">
        <h2>About SkillBridge</h2>

        <p>
          SkillBridge is an AI-assisted career development platform
          designed to help students connect their skills with
          industry requirements.
        </p>

        <br />

        <h2>Our Mission</h2>

        <p>
          Our mission is to help students identify skill gaps,
          improve technical knowledge and prepare for future careers.
        </p>

        <br />

        <h2>Our Vision</h2>

        <p>
          To make career guidance and personalized learning
          accessible to every student.
        </p>
      </section>

      <Footer />
    </>
  )
}

export default About