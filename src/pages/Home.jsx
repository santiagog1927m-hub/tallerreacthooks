import { useEffect } from "react";
import Usuario from "../components/Usuario";

function Home() {

  useEffect(() => {
    console.log("Página Home cargada");

    setTimeout(() => {
      console.log("Datos simulados cargados");
    }, 2000);

  }, []);

  return (
    <div>
      <h1>Bienvenido a Home</h1>

      <Usuario />
    </div>
  );
}

export default Home;