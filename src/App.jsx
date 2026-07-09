import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from './Components/Header/Header.jsx'
import ContenedorTareas from './Components/ContenedorTareas//ContenedorTareas.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <ContenedorTareas />
    </>
  )
}

export default App
