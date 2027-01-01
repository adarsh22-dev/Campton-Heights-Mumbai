import { useCallback, useEffect, useState } from 'react'
import { PROJECT, FLOORS } from './data/project'
import { calm } from './utils'
import Hero from './components/Hero'
import Homes from './components/Homes'
import FloorList from './components/FloorList'
import Enquire from './components/Enquire'
import Footer from './components/Footer'
import Tour from './components/Tour'

const N = FLOORS.length

export default function App() {
  const [cur, setCur] = useState(28)
  const [tourOpen, setTourOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('real', !PROJECT.sampleData)
    document.title = PROJECT.name + ', ' + PROJECT.location
  }, [])

  const pick = useCallback(n => {
    n = Math.max(1, Math.min(N, n))
    setCur(prev => (prev === n ? prev : n))
  }, [])

  const show = useCallback(
    n => {
      pick(n)
      document.getElementById('hero')?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
    },
    [pick]
  )

  return (
    <>
      <Hero cur={cur} onPick={pick} tourOpen={tourOpen} onEnter={() => setTourOpen(true)} />
      <Homes onShow={show} />
      <FloorList onShow={show} />
      <Enquire cur={cur} />
      <Footer />
      <Tour open={tourOpen} floor={cur} onStep={pick} onClose={() => setTourOpen(false)} />
    </>
  )
}
