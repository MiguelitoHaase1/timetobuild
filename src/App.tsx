import { BookingProvider } from './components/ui/BookingProvider'
import { About, NextEntry } from './lab/About'
import { Header } from './lab/Header'
import { Hero } from './lab/Hero'
import { Hypothesis, Method, Observation, Results } from './lab/Story'
import { contact, site } from './content'

/** The live page's content and story, in the Lab Notebook look (design/lab-notebook.md). A test version, 12 Dec 2026. */
function App() {
  return (
    <BookingProvider>
      <div id="top" className="ln-page">
        <div className="ln-margin">
          <Header />
          <Hero />
          <Observation />
          <Hypothesis />
          <Method />
          <Results />
          <About />
          <NextEntry />
          <footer className="ln-footer">
            <span>© {new Date().getFullYear()} {site.name} · {contact.name}</span>
            <span>{contact.domain}</span>
          </footer>
        </div>
      </div>
    </BookingProvider>
  )
}

export default App
