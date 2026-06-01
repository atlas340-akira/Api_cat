const contenedor = document.getElementById("gato");

async function obtenerGato() {

    const respuesta = await fetch(
        "https://api.thecatapi.com/v1/images/search"
    );

    const datos = await respuesta.json();

    contenedor.innerHTML = `
        <img src="${datos[0].url}" alt="Gato">
    `;
}

obtenerGato();