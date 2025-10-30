import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import SkillsAndTools from "./components/SkillsAndTools"
import Testimonials from "./components/Testimonials"
import AnalyticsPreview from "./components/AnalyticsPreview"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import EmailDesignShowcase from "./components/EmailDesignShowcase"

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <EmailDesignShowcase />
        <SkillsAndTools />
        <Testimonials />
        <AnalyticsPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
