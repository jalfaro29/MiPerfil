import React, {useState} from 'react';
import Contacto from './contactos.jsx';
import './formularioContacto.css';

export default function FormularioContacto(){
    const [form, setForm] = useState({
        id:'',
        nombre:'',
        correo:'',
        telefono:''
    });
    const [listaDeContactos, setListaDeContactos] = useState([]);
    const handleChange = (e) =>{
        const {name,value} = e.target
        setForm(prev => ({...prev,[name]:value}))
    }
    const handleSubmit = (e) =>{
        e.preventDefault();
          const nuevoContacto = {
                ...form,
                id: crypto.randomUUID() // ID único
            };

            setListaDeContactos(prev => [...prev, nuevoContacto]);

            limpiarCampos();
    }
    const limpiarCampos = () => {
        setForm({
            id:'',
            nombre:'',
            correo:'',
            telefono:''
        })
    }

    return (
        <>
            <h1>Agenda de contactos</h1>
            <form className='formulario' onSubmit={handleSubmit}>
                
                    <input type='text'
                        name='nombre'
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder='Nombre'
                        className="campo"
                    />
                    <input type='email'
                        name='correo'
                        value={form.correo}
                        onChange={handleChange}
                        placeholder='Correo'
                        className="campo"
                    />
                    <input
                        name='telefono'
                        type='tel'
                        required pattern='[0-9]{8}'
                        value={form.telefono}
                        onChange={handleChange}
                        className="campo"
                        placeholder='Escriba el número de teléfono'
                    />


            <div className="botones">
                    <button type='submit' className="btn agregar">Agregar</button>
                    <button type='button' className="btn limpiar" onClick={limpiarCampos}>Limpiar</button>
            </div>
                
            </form>
            <br></br>
        <Contacto listaDeContactos={listaDeContactos}/>
        </>
    )
}