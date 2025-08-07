import { useState } from 'react'
import About from './components/About'
import Footer from './components/Footer'
import Info from './components/Info'
import Intrests from './components/Intrests'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Info/>
      <About/>
      <Intrests/>
      <Footer/>
    </>
  )
}

export default App
