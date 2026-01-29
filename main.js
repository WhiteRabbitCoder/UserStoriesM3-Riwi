// ==========================================
// User Stories M3 - SPA Logic
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupWeek1();
    setupWeek2();
    setupWeek3();
    setupWeek4();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.week-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (link.classList.contains('disabled')) return;

            // Remove active from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active to clicked link
            link.classList.add('active');

            // Hide all sections, Show target
            const targetId = link.getAttribute('data-target');
            sections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.remove('d-none');
                } else {
                    section.classList.add('d-none');
                }
            });
        });
    });
}


// ==========================================
// WEEK 1 LOGIC
// ==========================================
function setupWeek1() {
    const btnRun = document.getElementById('btn-run-week1');
    const outputDiv = document.getElementById('week1-output');
    const resultText = document.getElementById('week1-result-text');

    if (btnRun) {
        btnRun.addEventListener('click', () => {
            const nombre = prompt("Week 1: ¿Cómo te llamas?");
            if (nombre === null) return; // User cancelled

            const edadStr = prompt("Week 1: ¿Cuántos años tienes?");
            if (edadStr === null) return;

            const edad = Number(edadStr);
            let mensaje = "";

            if (isNaN(edad) || edadStr.trim() === "") {
                mensaje = "Entrada inválida: por favor ingresa un número válido.";
                console.error(mensaje);
                outputDiv.className = "mt-4 alert alert-danger";
            } else {
                if (edad < 18) {
                    mensaje = `Hola ${nombre}, todavía eres menor de edad. ¡Disfruta aprendiendo!`;
                } else {
                    mensaje = `Hola ${nombre}, eres mayor de edad. ¡Éxitos en tus proyectos!`;
                }
                console.log(mensaje);
                outputDiv.className = "mt-4 alert alert-success";
                alert(mensaje);
            }

            resultText.textContent = mensaje;
            outputDiv.classList.remove('d-none');
        });
    }
}

// ==========================================
// WEEK 2 LOGIC
// ==========================================
function setupWeek2() {
    const listContainer = document.getElementById('product-list');
    const setOutput = document.getElementById('set-output');
    const btnRunSets = document.getElementById('btn-run-sets');

    // Data from gestion_datos.js
    const productos = {
        producto1: { id: 1, nombre: "Laptop HP", precio: 2500000 },
        producto2: { id: 2, nombre: "Mouse Logitech", precio: 45000 },
        producto3: { id: 3, nombre: "Teclado Mecánico", precio: 180000 },
        producto4: { id: 4, nombre: "Monitor Samsung", precio: 850000 },
        producto5: { id: 5, nombre: "Audífonos Sony", precio: 120000 }
    };

    // Render Products
    if (listContainer) {
        listContainer.innerHTML = ''; // Clear initial
        Object.values(productos).forEach(prod => {
            const item = document.createElement('div');
            item.className = 'list-group-item d-flex justify-content-between align-items-center';
            item.innerHTML = `
                <span>${prod.nombre}</span>
                <span class="badge bg-primary rounded-pill">$${prod.precio.toLocaleString()}</span>
            `;
            listContainer.appendChild(item);
        });
    }

    // Set Operations Logic
    if (btnRunSets) {
        btnRunSets.addEventListener('click', () => {
            let log = "";
            const logLine = (text) => log += `> ${text}\n`;

            const numerosConDuplicados = [1, 2, 3, 4, 5, 2, 3, 6, 7, 8, 1, 9, 10, 5];
            logLine("Array original con duplicados:");
            logLine(`[${numerosConDuplicados.join(', ')}]`);
            logLine("");

            logLine("Creando Set (eliminando duplicados)...");
            const numerosUnicos = new Set(numerosConDuplicados);
            logLine(`Set: {${Array.from(numerosUnicos).join(', ')}}`);
            logLine("");

            logLine("Agregando el número 15...");
            numerosUnicos.add(15);
            logLine(`Set: {${Array.from(numerosUnicos).join(', ')}}`);
            
            const buscar = 7;
            logLine(`¿Existe el ${buscar}? ${numerosUnicos.has(buscar)}`);
            
            const eliminar = 3;
            logLine(`Eliminando el ${eliminar}...`);
            numerosUnicos.delete(eliminar);
            logLine(`Set final: {${Array.from(numerosUnicos).join(', ')}}`);

            setOutput.innerHTML = `<pre>${log}</pre>`;
        });
    }
}

// ==========================================
// WEEK 3 LOGIC
// ==========================================
function setupWeek3() {
    const inputNota = document.getElementById('inputNota');
    const btnAgregar = document.getElementById('btnAgregar');
    const listaNotas = document.getElementById('listaNotas');
    const contadorElemento = document.getElementById('contador');

    if (!inputNota) return; // Guard clause

    let notas = [];

    // Functions
    const actualizarContador = () => {
        const cantidad = notas.length;
        contadorElemento.textContent = `${cantidad} ${cantidad === 1 ? 'nota guardada' : 'notas guardadas'}`;
    };

    const guardarEnLocalStorage = () => {
        localStorage.setItem('notas_spa', JSON.stringify(notas));
    };

    const renderizarNotas = () => {
        listaNotas.innerHTML = '';
        notas.forEach((nota, index) => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            
            const textoSpan = document.createElement('span');
            textoSpan.textContent = nota;
            
            const btnEliminar = document.createElement('button');
            btnEliminar.className = 'btn btn-danger btn-sm';
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.onclick = () => eliminarNota(index);

            li.appendChild(textoSpan);
            li.appendChild(btnEliminar);
            listaNotas.appendChild(li);
        });
        actualizarContador();
    };

    const cargarDesdeLocalStorage = () => {
        const notasGuardadas = localStorage.getItem('notas_spa');
        if (notasGuardadas) {
            notas = JSON.parse(notasGuardadas);
            renderizarNotas();
        }
    };

    const agregarNota = () => {
        const textoNota = inputNota.value.trim();
        if (textoNota) {
            notas.push(textoNota);
            guardarEnLocalStorage();
            renderizarNotas();
            inputNota.value = '';
            inputNota.focus();
        } else {
            alert('Por favor, escribe algo antes de agregar.');
        }
    };

    const eliminarNota = (index) => {
        const confirmacion = confirm(`¿Estás seguro de eliminar la nota: "${notas[index]}"?`);
        if (confirmacion) {
            notas.splice(index, 1);
            guardarEnLocalStorage();
            renderizarNotas();
        }
    };

    // Event Listeners
    btnAgregar.addEventListener('click', agregarNota);

    inputNota.addEventListener('keypress', (evento) => {
        if (evento.key === 'Enter') {
            agregarNota();
        }
    });

    // Init
    cargarDesdeLocalStorage();
}

//