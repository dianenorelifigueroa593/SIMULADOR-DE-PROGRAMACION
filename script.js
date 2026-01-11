let puntos = 0;
let errores = [];

function ingresar() {
    let nombre = document.getElementById("nombre").value.trim();

    if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/.test(nombre) || nombre.length < 2) {
        document.getElementById("error").textContent = "Nombre inválido";
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";
    document.getElementById("saludo").textContent = "Bienvenido/a " + nombre;
    mostrar("inicio");
}

function mostrar(id) {
    document.querySelectorAll(".seccion").forEach(s => s.style.display = "none");
    document.getElementById(id).style.display = "block";
}

function actualizarPuntaje() {
    document.getElementById("puntaje").textContent = `Puntaje: ${puntos} / 40`;
}

function respuesta(num, correcta, btn) {
    if (correcta) {
        puntos += 10;
    } else {
        errores.push("Revisar el uso de variables.");
    }
    btn.disabled = true;
    actualizarPuntaje();
}

function verificarP2() {
    let r = document.getElementById("p2").value.toLowerCase();
    if (r === "console.log") {
        puntos += 10;
    } else {
        errores.push("Practicar instrucciones como console.log.");
    }
    actualizarPuntaje();
}

function verificarP3() {
    let r = document.getElementById("p3").value;
    if (r === "bien") {
        puntos += 10;
    } else {
        errores.push("Reforzar el tema de condiciones.");
    }
    actualizarPuntaje();
}

function vf(valor) {
    if (valor) {
        puntos += 10;
    } else {
        errores.push("Recordar para qué sirve console.log.");
    }
    actualizarPuntaje();
}

function mostrarResultado() {
    mostrar("resultado");

    let mensaje = "";
    if (puntos >= 30) {
        mensaje = "Buen trabajo. Tienes buen dominio de los conceptos básicos.";
    } else if (puntos >= 20) {
        mensaje = "Resultado aceptable, pero puedes mejorar algunos temas.";
    } else {
        mensaje = "Necesitas reforzar programación básica.";
    }

    document.getElementById("mensajeFinal").textContent = mensaje;

    let lista = document.getElementById("errores");
    lista.innerHTML = "";

    if (errores.length === 0) {
        lista.innerHTML = "<li>No presentas errores. Excelente.</li>";
    } else {
        errores.forEach(e => {
            let li = document.createElement("li");
            li.textContent = e;
            lista.appendChild(li);
        });
    }
}
