import { useCallback, useEffect, useState } from 'react'
import { PROJECT, FLOORS } from './data/project'
import { calm } from './utils'
import Hero from './components/Hero'
import Homes from './components/Homes'
import FloorList from './components/FloorList'
import Enquire from './components/Enquire'
import Footer from './components/Footer'
import Tour from './components/Tour'
import SiteNav from './components/SiteNav'
import Overview from './components/Overview'
import Amenities from './components/Amenities'
import FloorPlans from './components/FloorPlans'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Construction from './components/Construction'
import Developer from './components/Developer'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import EnquiryForm from './components/EnquiryForm'
import Legal from './components/Legal'
import Floating from './components/Floating'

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
      <SiteNav />
      <Hero cur={cur} onPick={pick} tourOpen={tourOpen} onEnter={() => setTourOpen(true)} />
      <Overview />
      <Homes onShow={show} />
      <FloorList onShow={show} />
      <Amenities />
      <FloorPlans />
      <Gallery />
      <Location />
      <Construction />
      <Developer />
      <Pricing />
      <Faq />
      <Enquire cur={cur} />
      <EnquiryForm />
      <Legal />
      <Footer />
      <Floating />
      <Tour open={tourOpen} floor={cur} onStep={pick} onClose={() => setTourOpen(false)} />
    </>
  )
}
