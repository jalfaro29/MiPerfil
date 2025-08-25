import fotoDePerfil from "./imagenes/PHB_9239_WEB.jpg";
import InformacionGeneral from "./componentes/informacionGeneral/InformacionGeneral";
import Pasatiempos from "./componentes/pasatiempos/pasatiempos";
import Favoritos from "./componentes/favoritos/Favoritos";
import "./App.css";
import React,{useState,useEffect} from "react";
import FormularioContacto from "./componentes/contactos/formularioContacto";
import PersonajeFavorito from "./componentes/personajeFavorito/personajeFavorito";

function App() {
  const nombreCompleto = "José Ignacio Alfaro Rodríguez";
  const fotoPerfil = fotoDePerfil;
  const profesion = "Ingeniero en sistemas";
  const universidad = "Universidad Nacional de Costa Rica";
  const posicion = "Desarrollador full stack";
  const empresa = "Novacomp S.A.";
  const [mostrarContactos,setMostrarContactos] = useState(false);
  const [mostrarPersonaje,setMostrarPersonaje] = useState(false);


  const mostrarAgenda = () => {
    setMostrarContactos(!mostrarContactos);
  }
  const mostrarPersonajeFavorito = () => {
    setMostrarPersonaje(!mostrarPersonaje);
  }

  return (
    <div className="contenedor">
      <InformacionGeneral
        fotoPerfil={fotoPerfil}
        nombreCompleto={nombreCompleto}
        profesion={profesion}
        universidad={universidad}
        posicion={posicion}
        empresa={empresa}
      />
      <div className="botones">
         <button className="link-btn" onClick={mostrarAgenda}>Ver agenda de contactos</button>
         <button className="link-btn" onClick={mostrarPersonajeFavorito}>Personaje Favorito</button>
      </div>
      {
        mostrarContactos ?
        (
          <FormularioContacto/>
        ):mostrarPersonaje ? 
        (
          <PersonajeFavorito/>
        ):
        (
          <>
            
            <Pasatiempos/>
            <Favoritos/>
          </>
        )
      }
      
       
        
      
      
    </div>
  );
}

export default App;
