import { BookingProvider } from './components/ui/BookingProvider'
import { About, Contact } from './lab/About'
import { Header } from './lab/Header'
import { Hero } from './lab/Hero'
import { Hypothesis, Method, Observation, Results } from './lab/Story'
import { contact, site } from './content'

/** The whole page, in the Lab Notebook look (design/lab-notebook.md). */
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
          <Contact />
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
