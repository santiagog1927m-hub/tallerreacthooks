import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Formulario() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const guardar = (data) => {
    console.log(data);

    alert("Formulario enviado correctamente");

    reset();

    navigate("/home");
  };

  return (
    <div>
      <h1>Formulario de Registro</h1>

      <form onSubmit={handleSubmit(guardar)}>

        <input
          type="text"
          placeholder="Nombre"
          {...register("nombre", {
            required: "El nombre es obligatorio"
          })}
        />

        {errors.nombre && <p>{errors.nombre.message}</p>}

        <br />

        <input
          type="email"
          placeholder="Correo"
          {...register("correo", {
            required: "El correo es obligatorio"
          })}
        />

        {errors.correo && <p>{errors.correo.message}</p>}

        <br />

        <input
          type="password"
          placeholder="Contraseña"
          {...register("password", {
            required: "La contraseña es obligatoria",
            minLength: {
              value: 6,
              message: "Mínimo 6 caracteres"
            }
          })}
        />

        {errors.password && <p>{errors.password.message}</p>}

        <br />

        <button type="submit">
          Enviar
        </button>

      </form>
    </div>
  );
}

export default Formulario;