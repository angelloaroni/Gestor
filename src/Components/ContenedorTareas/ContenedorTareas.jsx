import { useState } from 'react'
import './ContenedorTareas.css'
import Tarea from './Tarea/Tarea'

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

const ContenedorTareas = () => {
    //actualizacion de tareas
    const [tareas, setTareas] = useState(tareasIniciales)
    
    return (
        <div className="contenedorTareas">
            {tareas.map((tarea, index) => (
                <Tarea
                    key={index}
                    nombreTarea={tarea.nombreTarea}
                    descripcionTarea={tarea.descripcionTarea}
                    fechaTarea={tarea.fechaTarea}
                    prioridadTarea={tarea.prioridadTarea}
                />
            ))}
        </div>
    )
}

export default ContenedorTareas