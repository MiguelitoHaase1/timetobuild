import { Hero, Shift, Problem, Approach, Examples, Contact } from './components/sections'
import { SiteHeader } from './components/ui/SiteHeader'

function App() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <Hero />
      <Shift />
      <Problem />
      <Approach />
      <Examples />
      <Contact />
    </div>
  )
}

export default App
