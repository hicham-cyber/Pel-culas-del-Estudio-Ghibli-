const contenedor = document.getElementById("contenedor");


fetch("https://ghibliapi.vercel.app/films")

    .then(respuesta => respuesta.json())
    .then(peliculas => {

        peliculas.forEach(pelicula => {
            const tarjeta = `
                <div class="card">
                    <img src="${pelicula.image}" alt="${pelicula.title}">
                    <h3>${pelicula.title}</h3>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.anio}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.puntuaciones}</p>
                </div>
            `;
            contenedor.innerHTML += tarjeta;
        });
    })
    .catch(error => {
        console.error("Error datos incorrectos:", error);
    });