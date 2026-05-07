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
        mostrarMensaje("Debe completar todos los campos.", "red");
        return;
    }

    if (nombre.length < 3) {
        mostrarMensaje("El nombre debe tener al menos 3 caracteres.", "red");
        return;
    }

    if (telefono.length < 6) {
        mostrarMensaje("El teléfono debe tener al menos 6 dígitos.", "red");
        return;
    }

    if (!correo.includes("@") || !correo.includes(".")) {
        mostrarMensaje("Ingrese un correo electrónico válido.", "red");
        return;
    }

    let contacto = {
        nombre: nombre,
        telefono: telefono,
        correo: correo
    };

    contactos.push(contacto);

    mostrarMensaje("Contacto agregado correctamente.", "green");

    formulario.reset();

    mostrarContactos();
});

function mostrarContactos() {
    listaContactos.innerHTML = "";

    if (contactos.length === 0) {
        listaContactos.innerHTML = "<p class='sin-contactos'>No hay contactos registrados.</p>";
        return;
    }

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

    mostrarMensaje("Contacto eliminado correctamente.", "green");

    mostrarContactos();
}

function mostrarMensaje(texto, color) {
    mensaje.innerText = texto;
    mensaje.style.color = color;
}

mostrarContactos();