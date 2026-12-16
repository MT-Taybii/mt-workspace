import { useEffect, useState } from 'react'

import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Skills from './component/Skills'

import { getBackendStatus } from './services/api'

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')
  useEffect(() => {
    getBackendStatus()
      .then(data => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Connection failed'))
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />

        <p>Backend Status: {backendStatus}</p>
      </main>
    </>
  )
}

export default App