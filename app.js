// Lista donde se guardan los nombres ingresados
let listaDeAmigos = [];

// Función para agregar un nuevo nombre a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim(); // Elimina espacios extra

    // Validar: que el nombre no esté vacío y no se repita
    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    if (listaDeAmigos.includes(nombre.toLowerCase())) {
        alert("Ese nombre ya fue ingresado.");
        return;
    }

    // Agregar el nombre (en minúscula para evitar duplicados visuales)
    listaDeAmigos.push(nombre.toLowerCase());

    // Mostrar la lista actualizada
    mostrarLista();

    // Limpiar el input
    input.value = "";
    input.focus();
}

// Función que actualiza el HTML para mostrar los nombres ingresados
function mostrarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = ""; // Limpiar contenido anterior

    // Recorrer la lista y crear un <li> por cada nombre
    listaDeAmigos.forEach(nombre => {
        const li = document.createElement("li");
        li.textContent = nombre;
        ul.appendChild(li);
    });
}

// Función para sortear un nombre aleatorio
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpiar resultado anterior

    // Validar que haya al menos un nombre
    if (listaDeAmigos.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
    const nombreSorteado = listaDeAmigos[indiceAleatorio];

    // Mostrar el nombre sorteado
    const li = document.createElement("li");
    li.textContent = ` El amigo secreto es: ${nombreSorteado}`;
    resultado.appendChild(li);

    // Reiniciar el juego
    listaDeAmigos = [];
    mostrarLista(); // Vacía la lista visual

     // Limpiar la caja de texto por si quedó algo
    document.getElementById("amigo").value = "";
}
