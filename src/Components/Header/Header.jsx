import './Header.css';

const Header = () =>{
    return(
        <header className="header">
            <div className = "tituloContainer">
                <h1>Gestión de Tareas</h1>
            </div>
            <div className = "opcionesContainer">
                <ul>
                    <li><a href = "#">Inicio</a></li>
                    <li><a href = "#">Opciones</a></li>
                    <li><a href = "#">AboutUs</a></li>
                    <li><a href = "#">Contactanos</a></li>
                </ul>
            </div>
        </header>
    )
}
export default Header;