import React from "react";
import {useState, useEffect} from "react";
import "./SideBar.css";

const SideBar = ({cantidadTareas, tareasCompletadas}) =>{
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
                    <p>Tareas Completadas: {tareasCompletadas} </p>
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