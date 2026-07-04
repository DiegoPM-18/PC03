import { Link } from "react-router";

function Menu() {

    return (

        <nav>
            <Link to="/index">Inicio</Link>
            {" | "}
            <Link to="/create">Nuevo Proyecto</Link>
        </nav>

    );

}

export default Menu;