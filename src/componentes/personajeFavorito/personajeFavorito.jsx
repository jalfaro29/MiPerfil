import fotoDePerfil from '../../imagenes/luffy.jpg';

function PersonajeFavorito(){
    const fotoPerfil = fotoDePerfil
    const nombreCompleto = 'Monkey D. Luffy';
    const profesion = 'Pirata';
    const universidad = 'Las aventuras en el Mar';
    const posicion = 'Capitan';
    const empresa = 'Going Merry'
    return (
        <>
            <section className='informacionGeneral'> 
                <h1>Personaje favorito</h1>
                <img src={fotoPerfil} alt='foto de perfil' className='perfil'/>
                <p>Nombre completo:</p> {nombreCompleto}
                <p>Profesión:</p> {profesion}
                <p>Universidad:</p> {universidad}
                <p>Puesto de trabajo:</p> {posicion}, {empresa}
            </section>
        </>
        
    )
}

export default PersonajeFavorito;