import './informacionGeneral.css'
function InformacionGeneral({fotoPerfil,nombreCompleto,profesion,universidad,posicion,empresa}){
    return (
        <>
            <section className='informacionGeneral'> 
                <h1>Información general</h1>
                <img src={fotoPerfil} alt='foto de perfil' className='perfil'/>
                <p>Nombre completo:</p> {nombreCompleto}
                <p>Profesión:</p> {profesion}
                <p>Universidad:</p> {universidad}
                <p>Puesto de trabajo:</p> {posicion}, {empresa}
            </section>
        </>
        
    )
}

export default InformacionGeneral;