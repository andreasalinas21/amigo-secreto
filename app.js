let amigos = [];

// Agregar amigo
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);   // Guardar en el array
    input.value = "";      // Limpiar campo

    // Borrar resultado anterior al iniciar nuevo juego
    document.getElementById("resultado").innerHTML = "";

    mostrarLista();        // Refrescar la lista
}

// Mostrar lista
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Sortear amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    // validación: al menos 2 nombres
    if (amigos.length === 1) {
        alert("Debes ingresar al menos 2 nombres para hacer el sorteo.");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];

    document.getElementById("resultado").innerHTML =
        "El amigo secreto es: <strong>" + amigoSorteado + "</strong>";

    // Limpiar lista y array para empezar un nuevo juego
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}
