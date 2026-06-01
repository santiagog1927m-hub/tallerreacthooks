import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Taller React Hooks</h2>

      <ul>
        <li>
          <Link to="/">Login</Link>
        </li>

        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/formulario">Formulario</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;