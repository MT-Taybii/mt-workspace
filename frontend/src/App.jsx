import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Skills from './component/Skills'

function App(){
  return(
    <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Skills />
            </main>
        </>
  )
}
export default App