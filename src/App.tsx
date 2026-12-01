import { Opening, Hero, Shift, Approach, Examples, Contact } from './components/sections'
import { SiteHeader } from './components/ui/SiteHeader'

function App() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <Opening />
      <Hero />
      <Approach />
      <Examples />
      <Shift />
      <Contact />
    </div>
  )
}

export default App
