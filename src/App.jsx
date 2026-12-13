import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'

function App(){
  return(
    <>
            <Navbar />
            <main>
                <Hero />
                <About />
            </main>
        </>
  )
}
export default App