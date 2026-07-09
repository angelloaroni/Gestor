import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from './Components/Header/Header.jsx'
import ContenedorTareas from './Components/ContenedorTareas//ContenedorTareas.jsx'
import './App.css'
import SideBar from './Components/SideBar/SideBar.jsx'

const tareasIniciales = [
    {
        nombreTarea: 'Estudiar React',
        descripcionTarea: 'Repasar props y componentes',
        fechaTarea: '2026-07-10',
        prioridadTarea: 'Alta'
    },
    {
        nombreTarea: 'Hacer ejercicio',
        descripcionTarea: '30 minutos de caminata',
        fechaTarea: '2026-07-09',
        prioridadTarea: 'Media'
    },
    {
        nombreTarea: 'Limpiar el cuarto',
        descripcionTarea: 'Organizar escritorio y ropa',
        fechaTarea: '2026-07-11',
        prioridadTarea: 'Baja'
    },
    {
        nombreTarea: 'Arreglar la pc',
        descripcionTarea: 'Organizar escritorio y ropa',
        fechaTarea: '2026-07-11',
        prioridadTarea: 'Baja'
    },
    {
        nombreTarea: 'Comprar nuevos audífonos',
        descripcionTarea: 'Organizar escritorio y ropa',
        fechaTarea: '2026-07-11',
        prioridadTarea: 'Baja'
    },
    {
        nombreTarea: 'Formatear el disco duro',
        descripcionTarea: 'Organizar escritorio y ropa',
        fechaTarea: '2026-07-11',
        prioridadTarea: 'Baja'
    }
]
function App() {
  const [tareasCompletadas, setTareasCompletadas] = useState(0)
  const [count, setCount] = useState(0)
  //actualizacion de tareas
  const [tareas, setTareas] = useState(tareasIniciales)
  return (
    <>
      <Header />
      <ContenedorTareas tareas = {tareas} setTareas = {setTareas} completadas = {tareasCompletadas} setCompletadas = {setTareasCompletadas}/>
      <SideBar cantidadTareas = {tareas.length, tareasCompletadas}/>
    </>
  )
}

export default App
