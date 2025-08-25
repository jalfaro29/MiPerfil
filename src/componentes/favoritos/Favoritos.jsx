import santaFe from "../../imagenes/hyundaiSantaFe.jpg";
import urus from "../../imagenes/lamborginiUrus.jpg";
import prado from "../../imagenes/toyotaPrado.webp";
import fideos from "../../imagenes/fideos.jpeg";
import pizza from "../../imagenes/pizza.webp";
import tomahawk from "../../imagenes/tomahawk.webp";
import turquesa from "../../imagenes/turquesa.webp";
import verde from "../../imagenes/verde.jpeg";
import negro from "../../imagenes/negro.webp";
function Favoritos() {
    const favoritos = [
    {
      imagen: santaFe,
      nombre: "Hyunda Santa Fe",
      descripcion: "Hyunda Santa Fe",
    },
    { imagen: urus, nombre: "Lamborgini urus", descripcion: "Lamborgini urus" },
    { imagen: prado, nombre: "Toyota Prado", descripcion: "Toyota Prado" },
    {
      imagen: fideos,
      nombre: "Fideos en salsa blanca",
      descripcion: "Fideos en salsa blanca",
    },
    { imagen: pizza, nombre: "Pizza", descripcion: "Pizza" },
    {
      imagen: tomahawk,
      nombre: "Corte de carne tomahawk",
      descripcion: "Corte de carne tomahawk",
    },
    { imagen: verde, nombre: "Verde", descripcion: "Verde" },
    { imagen: negro, nombre: "Negro", descripcion: "Negro" },
    { imagen: turquesa, nombre: "Turquesa", descripcion: "Turquesa" },
  ];
  return (
    <>
      <section>
        <h1>Favoritos</h1>
        <div className="galeria">
          {favoritos.map((imagen, indice) => (
            <div key={indice} className="pasatiempo">
              <p>{imagen.nombre}</p>
              <img
                src={imagen.imagen}
                alt={imagen.descripcion}
                className="pasatiempo-imagen"
                back
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export default Favoritos;
