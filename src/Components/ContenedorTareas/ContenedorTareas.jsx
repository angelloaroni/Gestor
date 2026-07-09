import { useState, useRef, useEffect, useCallback } from 'react'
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
const cantidadTareas = tareasIniciales.length;

// Cantidad de tareas visibles antes de necesitar scroll
const TAREAS_VISIBLES = 5

const ContenedorTareas = () => {
    //actualizacion de tareas
    const [tareas, setTareas] = useState(tareasIniciales)
    

    const scrollRef = useRef(null)

    const [hayMasAbajo, setHayMasAbajo] = useState(tareas.length > TAREAS_VISIBLES)

    const revisarScroll = useCallback(() => {
        const el = scrollRef.current
        if (!el) return

        if (tareas.length <= TAREAS_VISIBLES) {
            setHayMasAbajo(false)
            return
        }

        const margen = 4 
        const llegoAlFinal = el.scrollTop + el.clientHeight >= el.scrollHeight - margen
        setHayMasAbajo(!llegoAlFinal)
    }, [tareas.length])

    useEffect(() => {
        revisarScroll()
    }, [tareas, revisarScroll])

    return (
        <div className="contenedorTareasWrapper">
            <div
                className="contenedorTareas"
                ref={scrollRef}
                onScroll={revisarScroll}
            >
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

            {hayMasAbajo && (
                <div className="indicadorScroll" aria-hidden="true">
                    <span className="flechaScroll">⌄</span>
                </div>
            )}
        </div>
    )
}

export default {ContenedorTareas, cantidadTareas};