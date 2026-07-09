import { useState, useRef, useEffect, useCallback } from 'react'
import './ContenedorTareas.css'
import Tarea from './Tarea/Tarea'



// Cantidad de tareas visibles antes de necesitar scroll
const TAREAS_VISIBLES = 5

const ContenedorTareas = ({tareas, setTareas, tareasCompletadas, setTareasCompletadas}) => {
    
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
                        tareasCompletadas={tareasCompletadas}
                        setTareasCompletadas={setTareasCompletadas}
                        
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

export default ContenedorTareas