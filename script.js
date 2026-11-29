
// ==========================================
// GERIACARE - SISTEMA PRINCIPAL
// ==========================================

// CARGAR DATOS GUARDADOS
function cargarDatos(clave) {
    try {
        return JSON.parse(localStorage.getItem(clave)) || [];
    } catch (error) {
        return [];
    }
}

let residentes = cargarDatos("geriacare_residentes");
let evaluaciones = cargarDatos("geriacare_evaluaciones");
let incidencias = cargarDatos("geriacare_incidencias");

// GUARDAR INFORMACION
function guardarDatos() {
    localStorage.setItem("geriacare_residentes", JSON.stringify(residentes));
    localStorage.setItem("geriacare_evaluaciones", JSON.stringify(evaluaciones));
    localStorage.setItem("geriacare_incidencias", JSON.stringify(incidencias));
}

// ==========================================
// NAVEGACION
// ==========================================

const enlaces = document.querySelectorAll("nav a");
const secciones = document.querySelectorAll(".seccion");

enlaces.forEach(enlace => {
    enlace.addEventListener("click", function(event) {
        event.preventDefault();

        const destino = this.dataset.seccion;

        secciones.forEach(seccion => {
            seccion.classList.add("oculto");
        });

        document.getElementById(destino).classList.remove("oculto");

        enlaces.forEach(item => item.classList.remove("activo"));
        this.classList.add("activo");

        actualizarTodo();
    });
});

// ==========================================
// RESIDENTES
// ==========================================

const formularioResidente = document.getElementById("formResidente");

formularioResidente.addEventListener("submit", function(event) {
    event.preventDefault();

    const nuevoResidente = {
        nombre: document.getElementById("nombre").value.trim(),
        edad: document.getElementById("edad").value,
        habitacion: document.getElementById("habitacion").value.trim()
    };

    residentes.push(nuevoResidente);
    guardarDatos();

    formularioResidente.reset();
    actualizarTodo();

    alert("Residente registrado correctamente.");
});

function mostrarResidentes() {
    const lista = document.getElementById("listaResidentes");
    const mensaje = document.getElementById("mensajeVacio");

    lista.innerHTML = "";

    residentes.forEach((residente, indice) => {
        const fila = document.createElement("tr");

        [
            residente.nombre,
            residente.edad,
            residente.habitacion
        ].forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        const celdaAccion = document.createElement("td");
        const boton = document.createElement("button");

        boton.textContent = "Eliminar";
        boton.type = "button";

        boton.addEventListener("click", function() {
            if (confirm("¿Deseas eliminar este residente?")) {
                residentes.splice(indice, 1);
                guardarDatos();
                actualizarTodo();
            }
        });

        celdaAccion.appendChild(boton);
        fila.appendChild(celdaAccion);
        lista.appendChild(fila);
    });

    mensaje.style.display = residentes.length ? "none" : "block";

    document.getElementById("totalResidentes").textContent = residentes.length;
    document.getElementById("reporteResidentes").textContent = residentes.length;
}

// ==========================================
// ACTUALIZAR LISTAS DE RESIDENTES
// ==========================================

function actualizarSelectores() {
    const selectores = [
        document.getElementById("residenteEval"),
        document.getElementById("residenteInc")
    ];

    selectores.forEach(selector => {
        const valorAnterior = selector.value;

        selector.innerHTML =
            '<option value="">Selecciona un residente</option>';

        residentes.forEach(residente => {
            const opcion = document.createElement("option");

            opcion.value = residente.nombre;
            opcion.textContent = residente.nombre;

            selector.appendChild(opcion);
        });

        if (residentes.some(r => r.nombre === valorAnterior)) {
            selector.value = valorAnterior;
        }
    });
}

// ==========================================
// EVALUACIONES
// ==========================================

const formularioEvaluacion = document.getElementById("formEvaluacion");

formularioEvaluacion.addEventListener("submit", function(event) {
    event.preventDefault();

    const nuevaEvaluacion = {
        residente: document.getElementById("residenteEval").value,
        fecha: document.getElementById("fechaEval").value,
        tipo: document.getElementById("tipoEval").value,
        observaciones: document.getElementById("observacionesEval").value.trim()
    };

    evaluaciones.push(nuevaEvaluacion);
    guardarDatos();

    formularioEvaluacion.reset();
    actualizarTodo();

    alert("Evaluación guardada correctamente.");
});

function mostrarEvaluaciones() {
    const lista = document.getElementById("listaEvaluaciones");
    const mensaje = document.getElementById("mensajeEvaluaciones");

    lista.innerHTML = "";

    evaluaciones.forEach((evaluacion, indice) => {
        const fila = document.createElement("tr");

        [
            evaluacion.residente,
            evaluacion.fecha,
            evaluacion.tipo,
            evaluacion.observaciones
        ].forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        const celdaAccion = document.createElement("td");
        const boton = document.createElement("button");

        boton.textContent = "Eliminar";
        boton.type = "button";

        boton.addEventListener("click", function() {
            if (confirm("¿Deseas eliminar esta evaluación?")) {
                evaluaciones.splice(indice, 1);
                guardarDatos();
                actualizarTodo();
            }
        });

        celdaAccion.appendChild(boton);
        fila.appendChild(celdaAccion);
        lista.appendChild(fila);
    });

    mensaje.style.display = evaluaciones.length ? "none" : "block";

    document.getElementById("totalEvaluaciones").textContent =
        evaluaciones.length;

    document.getElementById("reporteEvaluaciones").textContent =
        evaluaciones.length;
}

// ==========================================
// INCIDENCIAS
// ==========================================

const formularioIncidencia = document.getElementById("formIncidencia");

formularioIncidencia.addEventListener("submit", function(event) {
    event.preventDefault();

    const nuevaIncidencia = {
        residente: document.getElementById("residenteInc").value,
        fecha: document.getElementById("fechaInc").value,
        tipo: document.getElementById("tipoInc").value,
        descripcion: document.getElementById("descripcionInc").value.trim(),
        prioridad: document.getElementById("prioridadInc").value
    };

    incidencias.push(nuevaIncidencia);
    guardarDatos();

    formularioIncidencia.reset();
    actualizarTodo();

    alert("Incidencia registrada correctamente.");
});

function mostrarIncidencias() {
    const lista = document.getElementById("listaIncidencias");
    const mensaje = document.getElementById("mensajeIncidencias");

    lista.innerHTML = "";

    incidencias.forEach((incidencia, indice) => {
        const fila = document.createElement("tr");

        [
            incidencia.residente,
            incidencia.fecha,
            incidencia.tipo,
            incidencia.prioridad,
            incidencia.descripcion
        ].forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        const celdaAccion = document.createElement("td");
        const boton = document.createElement("button");

        boton.textContent = "Eliminar";
        boton.type = "button";

        boton.addEventListener("click", function() {
            if (confirm("¿Deseas eliminar esta incidencia?")) {
                incidencias.splice(indice, 1);
                guardarDatos();
                actualizarTodo();
            }
        });

        celdaAccion.appendChild(boton);
        fila.appendChild(celdaAccion);
        lista.appendChild(fila);
    });

    mensaje.style.display = incidencias.length ? "none" : "block";

    document.getElementById("totalIncidencias").textContent =
        incidencias.length;

    document.getElementById("reporteIncidencias").textContent =
        incidencias.length;
}

// ==========================================
// REPORTES Y GRAFICAS
// ==========================================

function mostrarReportes() {

    // ACTUALIZAR TOTALES
    document.getElementById("reporteResidentes").textContent =
        residentes.length;

    document.getElementById("reporteEvaluaciones").textContent =
        evaluaciones.length;

    document.getElementById("reporteIncidencias").textContent =
        incidencias.length;

    // GRAFICA GENERAL
    const datosGenerales = [
        {
            nombre: "Residentes",
            cantidad: residentes.length,
            clase: "barra-residentes"
        },
        {
            nombre: "Evaluaciones",
            cantidad: evaluaciones.length,
            clase: "barra-evaluaciones"
        },
        {
            nombre: "Incidencias",
            cantidad: incidencias.length,
            clase: "barra-incidencias"
        }
    ];

    const maximo = Math.max(
        ...datosGenerales.map(dato => dato.cantidad),
        1
    );

    const graficaGeneral = document.getElementById("graficaGeneral");

    graficaGeneral.innerHTML = datosGenerales.map(dato => {
        const porcentaje = (dato.cantidad / maximo) * 100;

        return `
            <div class="grafica-fila">
                <span class="grafica-etiqueta">${dato.nombre}</span>

                <div class="grafica-track">
                    <div class="grafica-fill ${dato.clase}"
                         style="width: ${porcentaje}%">
                    </div>
                </div>

                <span class="grafica-numero">${dato.cantidad}</span>
            </div>
        `;
    }).join("");

    // GRAFICA DE INCIDENCIAS POR NIVEL
    const niveles = [
        {
            nombre: "Informativas",
            cantidad: incidencias.filter(
                incidencia => incidencia.prioridad === "Informativo"
            ).length,
            clase: "barra-informativa"
        },
        {
            nombre: "Seguimiento",
            cantidad: incidencias.filter(
                incidencia => incidencia.prioridad === "Requiere seguimiento"
            ).length,
            clase: "barra-seguimiento"
        },
        {
            nombre: "Prioritarias",
            cantidad: incidencias.filter(
                incidencia => incidencia.prioridad === "Atención prioritaria"
            ).length,
            clase: "barra-prioritaria"
        }
    ];

    const totalIncidencias = incidencias.length;

    const graficaPrioridad = document.getElementById("graficaPrioridad");

    graficaPrioridad.innerHTML = niveles.map(nivel => {
        const porcentaje = totalIncidencias > 0
            ? (nivel.cantidad / totalIncidencias) * 100
            : 0;

        return `
            <div class="grafica-fila">
                <span class="grafica-etiqueta">${nivel.nombre}</span>

                <div class="grafica-track">
                    <div class="grafica-fill ${nivel.clase}"
                         style="width: ${porcentaje}%">
                    </div>
                </div>

                <span class="grafica-numero">${nivel.cantidad}</span>
            </div>
        `;
    }).join("");

    // RESUMEN DE INCIDENCIAS
    const resumen = document.getElementById("resumenReportes");

    if (totalIncidencias === 0) {
        resumen.textContent = "No hay incidencias registradas.";
    } else {
        const prioritarias = niveles[2].cantidad;
        const seguimiento = niveles[1].cantidad;
        const informativas = niveles[0].cantidad;

        resumen.textContent =
            "Se han registrado " + totalIncidencias +
            " incidencias. Atención prioritaria: " + prioritarias +
            ". Requieren seguimiento: " + seguimiento +
            ". Informativas: " + informativas + ".";
    }
}

// ==========================================
// ACTUALIZAR TODO EL SISTEMA
// ==========================================

function actualizarTodo() {
    mostrarResidentes();
    actualizarSelectores();
    mostrarEvaluaciones();
    mostrarIncidencias();
    mostrarReportes();
}

// CARGAR DATOS AL INICIAR
actualizarTodo();
