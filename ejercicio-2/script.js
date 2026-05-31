fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        document.getElementById("nombre").textContent = data.name;
        document.getElementById("email").textContent = data.email;
        document.getElementById("telefono").textContent = data.phone;
    })
    .catch(error => {
        console.error("Error al obtener los datos:", error);
    });