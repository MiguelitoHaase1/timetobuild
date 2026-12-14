import { About, Contact, Partners } from './lab/About'
import { Footer } from './lab/Footer'
import { Header } from './lab/Header'
import { Hero } from './lab/Hero'
import { Podcast } from './lab/Podcast'
import { Hypothesis, Method, Observation, Results } from './lab/Story'

/** The whole page, in the Lab Notebook look (visual-identity.md). */
function App() {
  return (
    <div id="top" className="ln-page">
      <div className="ln-margin">
        <Header />
        <Hero />
        <Observation />
        <Hypothesis />
        <Method />
        <Results />
        <About />
        <Partners />
        <Contact />
        <Footer />
        <Podcast />
      </div>
    </div>
  )
}

export default App
