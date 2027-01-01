import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Login from './pages/Login'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="features" id="features">
        <h2 className="text-3xl font-bold text-blue-400">
  What SkillBridge Offers
</h2>

        <div className="feature-container">
          <Card
            title="🎯 Skill Gap Analysis"
            description="Identify missing technical skills and understand what you need to improve."
          />

          <Card
            title="🤖 AI Career Guidance"
            description="Discover career opportunities based on your interests and current skills."
          />

          <Card
            title="📚 Learning Roadmap"
            description="Get personalized learning recommendations to improve your technical knowledge."
          />
        </div>
      </section>

      <section className="about">
        <h2>About SkillBridge</h2>
        <p>
          SkillBridge is an AI-assisted platform designed to
          bridge the gap between students' existing skills
          and industry requirements.
        </p>
      </section>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App