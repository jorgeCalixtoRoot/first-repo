const inventario = [
    { titulo: 'Resacon en las Vegas', edadMinima: 18, precio: 4, esEstreno: true },
    { titulo: 'Predator', edadMinima: 16, precio: 5, esEstreno: true },
    { titulo: 'Amenaza', edadMinima: 12, precio: 8, esEstreno: false }
]

const generarCartelera = edadUsuario => {
    let mapear = inventario.map(pelicula => {
        if(pelicula.esEstreno === true){
            pelicula.precio = pelicula.precio * 1.20
        }
        if(edadUsuario >= pelicula.edadMinima){
            pelicula.edadMinima = 'Permitido'
        }else {
            pelicula.edadMinima = 'Denegado'
        }
        return pelicula
    })
    console.table(mapear)    
}

generarCartelera(19)


// const peliculas = [
//   { titulo: "Aventura Espacial", edadMinima: 12, precio: 8.5, esEstreno: true },
//   { titulo: "Comedia Local", edadMinima: 0, precio: 6.0, esEstreno: false },
//   { titulo: "Drama Histórico", edadMinima: 16, precio: 7.25, esEstreno: false },
//   { titulo: "Terror Nocturno", edadMinima: 18, precio: 9.0, esEstreno: true }
// ];

// const generarCartelera = (lista, edadUsuario) => {
//     return lista.map(peli=>{
//         let precioFinal = peli.precio;

//         // logica de precios
//         if(peli.esEstreno){
//             precioFinal = peli.precio * 1.20
//         }

//         let acceso = edadUsuario >= peli.edadMinima ? 'Permitido' : 'Denegado'

//         return {
//             titulo: peli.titulo,
//             precioTotal: precioFinal.toFixed(2),
//             estadoAcceso: acceso 
//         }

//     });
// }

// const edadAlumno = 17;

// const carteleraHoy = generarCartelera(peliculas, edadAlumno)

// console.table(carteleraHoy)