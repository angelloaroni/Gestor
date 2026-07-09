import React from "react";
import {useState, useEffect} from "react";
import contenedorTareas from '../ContenedorTareas/ContenedorTareas.jsx';
import "./SideBar.css";

const SideBar = () =>{
    const cantidadTareas = contenedorTareas.cantidadTareas();
    //para la hora
    const [hora, setHora] = useState(new Date().toLocaleTimeString());

    useEffect(()=>{
        const intervalo = setInterval(()=>{
            setHora(new Date().toLocaleTimeString());
        },1000);
    },[]);

    return (
        <>
            <div className = "sideBarContainer">
                <div className = "horaContainer">
                    <h1>{hora}</h1>
                </div>
                <div className = "statsContainer">
                    <p>Tareas Pendientes: {cantidadTareas}</p>
                    <p>Tareas Completadas: </p>
                </div>
                <div className = "divisor">

                </div>
                <div className = "calendarioContainer">

                </div>
            </div>
        </>
    )
}

export default SideBar;