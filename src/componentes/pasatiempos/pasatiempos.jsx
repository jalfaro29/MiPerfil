import bicicleta from "../../imagenes/bicicleta.jpg";
import jardineria from "../../imagenes/jardineria.jpg";
import pasear from "../../imagenes/pasear.jpg";

function Pasatiempos() {
     const pasatiempos = [
        {
          imagen: bicicleta,
          nombre: "Andar en bicicleta",
          descripcion:
            "Me encanta recorrer rutas en bicicleta los fines de semana.",
        },
        {
          imagen: jardineria,
          nombre: "Jardinería",
          descripcion: "Cuidar mis plantas.",
        },
        {
          imagen: pasear,
          nombre: "Pasear",
          descripcion: "Disfruto pasear  y conectar con la naturaleza.",
        },
      ];
  return (
    <>
      <section>
        <h1>Pasatiempos</h1>
        <div className="galeria">
          {pasatiempos.map((imagen, indice) => (
            <div key={indice} className="pasatiempo">
              <p>{imagen.nombre}</p>
              <img
                src={imagen.imagen}
                alt={imagen.descripcion}
                className="pasatiempo-imagen"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Pasatiempos;