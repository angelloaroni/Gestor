import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from './Components/Header/Header.jsx'
import ContenedorTareas from './Components/ContenedorTareas//ContenedorTareas.jsx'
import './App.css'
import SideBar from './Components/SideBar/SideBar.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <ContenedorTareas />
      <SideBar />
    </>
  )
}

export default App
