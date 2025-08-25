import React,{useEffect,useState} from "react";
import './contactos.css'

export default function Contactos({listaDeContactos}) {
    let contactosIniciales = listaDeContactos;
    /* [
        {id:1, nombre:'Ignacio Alfaro', correo:'ignacioalfaro9429@gmail.com', telefono:86327090},
        {id:2, nombre:'José Rodríguez', correo:'jose94@gmail.com', telefono:86324050}
    ];*/
    const [contactos,setContactos] = useState(contactosIniciales);
    const [contactoBuscado,setContactoBuscado] = useState('');


    const eliminarContacto = (id) => {
          setContactos(cont => cont.filter(c => c.id !== id));
    }
    useEffect(() => {
        setContactos(listaDeContactos);
    }, [listaDeContactos]);
    useEffect(() =>{
       const buscarContacto = (contactoBuscado) => {
            if (!contactoBuscado.trim()) {
                setContactos(listaDeContactos);
                return;
            }

            const filtrados = listaDeContactos.filter(c =>
                c.nombre.toLowerCase().includes(contactoBuscado.toLowerCase())
            );
            setContactos(filtrados);
        };
        buscarContacto(contactoBuscado);

    },[contactoBuscado,listaDeContactos]);
  


    return(
        <div className="agenda">
               <div class="search-container">
                    <input type="text" onChange={(e) => setContactoBuscado(e.target.value)} placeholder="Buscar..." />
                    <span class="material-icons">search</span>
                </div>
            {
                contactos  && contactos.length > 0 ?
                (
                     <>
                        <table border={1}>
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Correo</th>
                                        <th>Teléfono</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {contactos.map(c => (
                                        <tr key={c.id}>
                                            <td>{c.nombre}</td>
                                            <td>{c.correo}</td>
                                            <td>+506 {c.telefono}</td>
                                            <td>
                                                <button onClick={() => eliminarContacto(c.id)}>
                                                    <span className="material-icons" title="Eliminar">delete</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                ):
                (
                    <p>No hay contactos por mostrar</p>
                )
            }
           
        </div>
    )
}