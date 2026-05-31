const boton = document.getElementById("btnPersonaje");

const nombre = document.getElementById("nombre");

const estado = document.getElementById("estado");

const imagen = document.getElementById("imagen");


boton.addEventListener("click", function () {

    fetch("https://rickandmortyapi.com/api/character/1")

        .then(function (respuesta) {

            return respuesta.json();

        })

        .then(function (data) {

            nombre.textContent = data.name;

            estado.textContent = "Estado: " + data.status;

            imagen.src = data.image;

        });

});