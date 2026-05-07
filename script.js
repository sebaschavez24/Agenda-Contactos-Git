let contactos = [];

let formulario = document.getElementById("formContacto");
let listaContactos = document.getElementById("listaContactos");
let mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();

    if (nombre === "" || telefono === "" || correo === "") {
        mensaje.innerText = "Debe completar todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    let contacto = {
        nombre: nombre,
        telefono: telefono,
        correo: correo
    };

    contactos.push(contacto);

    mensaje.innerText = "Contacto agregado correctamente.";
    mensaje.style.color = "green";

    formulario.reset();

    mostrarContactos();
});

function mostrarContactos() {
    listaContactos.innerHTML = "";

    contactos.forEach(function(contacto, indice) {
        let tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-contacto");

        tarjeta.innerHTML = `
            <h3>${contacto.nombre}</h3>
            <p><strong>Teléfono:</strong> ${contacto.telefono}</p>
            <p><strong>Correo:</strong> ${contacto.correo}</p>
            <button class="btn-eliminar" onclick="eliminarContacto(${indice})">Eliminar</button>
        `;

        listaContactos.appendChild(tarjeta);
    });
}

function eliminarContacto(indice) {
    contactos.splice(indice, 1);

    mensaje.innerText = "Contacto eliminado correctamente.";
    mensaje.style.color = "green";

    mostrarContactos();
}