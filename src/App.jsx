import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './views/Home'
import Learn from './views/Learn'
import Ask from './views/Ask'
import Build from './views/Build'

const VIEWS = { home: Home, learn: Learn, ask: Ask, build: Build }

export default function App() {
  const [route, setRoute] = useState({ view: 'home', params: null })

  const navigate = (view, params = null) => setRoute({ view, params })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  const View = VIEWS[route.view] ?? Home

  return (
    <>
      <Navbar view={route.view} navigate={navigate} />
      <main id="main">
        {/* key remounts the view so params (deep links from chat CTAs) apply cleanly */}
        <View key={route.view} params={route.params} navigate={navigate} />
      </main>
      <Footer />
    </>
  )
}
