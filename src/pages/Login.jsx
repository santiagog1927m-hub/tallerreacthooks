import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div>

      <h1>Login</h1>

      <button onClick={() => navigate("/home")}>
        Ingresar
      </button>

      <button onClick={() => navigate("/formulario")}>
        Ir al Formulario
      </button>

    </div>
  );
}

export default Login;