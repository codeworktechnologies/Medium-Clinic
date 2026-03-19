import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Tips from '../components/Tips'
import Doctor from '../components/Doctor'
import Schedule from '../components/Schedule'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
        <Navbar />
        <Hero />
        <Services />
        <Tips />
        <Doctor />
        <Schedule />
        <Footer />
    </>
  )
}

export default Home