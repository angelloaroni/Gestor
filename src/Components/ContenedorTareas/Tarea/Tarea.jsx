import './Tarea.css'

const Tarea = ({ nombreTarea, descripcionTarea, fechaTarea, prioridadTarea, tareaCompletada, setTareaCompletada}) => {
    
    const aumentarCompletadas =()=>{
        setTareaCompletada(tareaCompletada + 1);
    }
    return (
        
        <>
        <div className="tareaFila">
            <div className="fondoTarea">
                <div className="contenidoTarea">
                    <div>
                        <h1>Nombre de la Tarea: {nombreTarea}</h1>
                    </div>
                    <div>
                        <p>Prioridad de la Tarea: {prioridadTarea}</p>
                        <p>Descripcion de la Tarea: {descripcionTarea}</p>
                        <p>Fecha limite de la tarea: {fechaTarea}</p>
                        <p>Estado de la Tarea: Sin Completar</p>
                    </div>
                </div>
            </div>
            <div className="botonesTarea">
                <button id="botonCompletar">Completar</button>
                <button id="botonEliminar">Eliminar</button>
                <button id="botonEditar">Editar</button>
            </div>
        </div>
        </>
    )
}
export default Tarea
