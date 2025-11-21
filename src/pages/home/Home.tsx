import Hero from './components/HeroSection'
import About from './components/HomeAboutUs'
import Services from './components/HomeCoreServices'
import Portfolio from './components/HomePorfolio'
import Team from './components/HomeTeamSection'
import Contact from './components/HomeContactSection'
import Footer from '../../components/footer/Footer'

export default function Home() {
  return (
    <>
    <Hero />
    <About />
    <Services />
    <Portfolio />
    <Team />
    <Contact />
    <Footer />
    </>
  )
}
