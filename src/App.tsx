import { Hero, Shift, Problem, Approach, Examples, Contact } from './components/sections'
import { BookingProvider } from './components/ui/BookingProvider'
import { SiteHeader } from './components/ui/SiteHeader'

function App() {
  return (
    <BookingProvider>
      <div id="top" className="min-h-screen">
        <SiteHeader />
        <Hero />
        <Shift />
        <Problem />
        <Approach />
        <Examples />
        <Contact />
      </div>
    </BookingProvider>
  )
}

export default App
