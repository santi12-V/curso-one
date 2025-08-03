let amigos =[]

function agregarInput(nombre) {
    if (nombre && nombre.trim() !== "") {// Verificar que el nombre no esté vacío
        amigos.push(nombre.trim()); // Eliminar espacios en blanco al inicio y al final
        actualizarLista(); // Llamar a la función para actualizar la lista de amigos
    }else{alert("espacio en blanco no valido"); }
     }
    function agregarAmigo() {
        let boton = document.querySelector(".button-add");// Obtener el botón
        let input = document.querySelector("#amigo");// Obtener el input
        let nombre = input.value; // Obtener el valor del input

       
        boton.innerHTML = "agregando"; // Cambiar el texto del botón
        input.value = ""; // Limpiar el input   
        agregarInput(nombre); // Llamar a la función para agregar el amigo // Mostrar un mensaje de confirmación
        console.log(`Amigo agregado: ${nombre}`);
        
        boton.innerHTML = "Añadir"; // Cambiar el texto del botón 
                
    } 
    function actualizarLista() {
        let lista = document.getElementById("listaAmigos"); // Obtener la lista
        lista.innerHTML = ""; // Limpiar la lista
       
        amigos.forEach(function (nombre) { // Recorrer el array de amigos
            let item = document.createElement("li"); // Crear un elemento li
           item.textContent = nombre; // Asignar el nombre del amigo al li
            lista.appendChild(item); // Agregar el li a la lista});
        });
    }
function sortearAmigo() {
    let resultado= document.querySelector("#amigo-sorteado"); // Obtener el botón de sorteo
    if (amigos.length < 2 ) { // Verificar que haya al menos dos amigos
        alert("por favor ingrese por lo menos 2 nombres.");
        return;
    }
    let indiceAmigo = Math.floor(Math.random() * amigos.length); // Generar un número aleatorio entre 0 y la longitud del array de amigos
    let amigoElegido = amigos[indiceAmigo]; // Obtener el amigo sorteado
     resultado.textContent = "Amigo sorteado: " + amigoElegido;
     
    //alert("Amigo sorteado: " + amigoElegido); // Mostrar el amigo sorteado en un alert
}