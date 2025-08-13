// --- Funciones Constructoras ---

// Clase Paciente: Almacena los datos personales del paciente. 
function Paciente(nombre, edad, rut, diagnostico) {
    // Atributos "privados" usando closures.
    let _nombre = nombre;
    let _edad = edad;
    let _rut = rut;
    let _diagnostico = diagnostico;

    // getters para acceder a los datos.
    this.getNombre = function () { return _nombre; }
    this.getEdad = function () { return _edad; }
    this.getRut = function () { return _rut; }
    this.getDiagnostico = function () { return _diagnostico; }

    // setters para modificar los datos de forma controlada.
    this.setNombre = function (newNombre) { _nombre = newNombre; }
    this.setEdad = function (newEdad) { _edad = newEdad; }
    this.setRut = function (newRut) { _rut = newRut; }
    this.setDiagnostico = function (newDiagnostico) { _diagnostico = newDiagnostico; }
}

// Método de prototipo para una representación en string del objeto Paciente.
// Esto permite que cada instancia de Paciente pueda ser mostrada de forma legible.
Paciente.prototype.toString = function () {
    return `Paciente: ${this.getNombre()}, Edad: ${this.getEdad()}, RUT: ${this.getRut()}, Diagnóstico: ${this.getDiagnostico()}`;
};
// Clase Consultorio: Gestiona la lista de pacientes.
function Consultorio(nombre) {
    let _nombre = nombre;
    let _pacientes = [];

    // Getter y Setter para el nombre del consultorio.
    this.getNombre = function () { return _nombre; };
    this.setNombre = function (nuevoNombre) { _nombre = nuevoNombre; };
    this.getPacientes = function () { return _pacientes; };

    // Método para agregar un paciente, validando su tipo.
    this.agregarPaciente = function (paciente) {
        if (paciente instanceof Paciente) {
            _pacientes.push(paciente);
        } else {
            console.error("El objeto no es una instancia de Paciente.");
        }
    };
}
// --- Métodos de Prototipo de Consultorio ---

// Método para mostrar todos los pacientes.
// Usa forEach para iterar sobre el array de pacientes y el método toString de cada paciente.
Consultorio.prototype.mostrarTodos = function() {
  console.log(`\n--- Listado de todos los pacientes en ${this.getNombre()}: ---`);
  this.getPacientes().forEach(paciente => console.log(paciente.toString()));
};

// Método para buscar un paciente por nombre.
// ¡Sintaxis corregida! La variable del parámetro debe coincidir con la usada en el find().
Consultorio.prototype.buscarPorNombre = function(nombre) {
  const pacienteEncontrado = this.getPacientes().find(paciente => paciente.getNombre() === nombre);
  if (pacienteEncontrado) {
    console.log(`\n--- Paciente encontrado: ---`);
    console.log(pacienteEncontrado.toString());
    return pacienteEncontrado;
  } else {
    console.log(`\nNo se encontró ningún paciente con el nombre "${nombre}".`);
    return null;
  }
};

// --- Instanciación y Ejecución ---

// 1. Crear instancias de pacientes
const paciente1 = new Paciente("Juan Pérez", 30, "12345678-9", "Gripe");
const paciente2 = new Paciente("Ana Gómez", 25, "98765432-1", "Covid-19");
const paciente3 = new Paciente("Pedro Martínez", 55, "12345432-1", "Diabetes");
const paciente4 = new Paciente("María López", 40, "87654321-0", "Hipertensión");
const paciente5 = new Paciente("Carlos López", 60, "11223344-5", "Asma");

// 2. Crear una instancia del consultorio
const consultorio1 = new Consultorio("Consultorio Central");

// 3. Agregar los pacientes al consultorio
consultorio1.agregarPaciente(paciente1);
consultorio1.agregarPaciente(paciente2);
consultorio1.agregarPaciente(paciente3);
consultorio1.agregarPaciente(paciente4);
consultorio1.agregarPaciente(paciente5);

// --- Ejecución de los métodos en consola ---
// 4. Ejecutar los métodos de Consultorio
// consultorio1.mostrarTodos();

// consultorio1.buscarPorNombre("Ana Gomez"); // Búsqueda exitosa
// consultorio1.buscarPorNombre("Carlos Lopez"); // Búsqueda fallida

// // 5. Modificar un paciente y verificar el cambio
// paciente1.setDiagnostico("Alergia estacional");
// console.log("\n--- Datos de Juan Perez después de la modificación: ---");
// consultorio1.buscarPorNombre("Juan Perez");


// --- Lógica del DOM (Dentro del DOMContentLoaded) ---
document.addEventListener("DOMContentLoaded", () => {
    // Referencias a los elementos del DOM
    const pacientesContenedor = document.getElementById("pacientes-contenedor");
    const inputBusqueda = document.getElementById("nombre-busqueda");
    const btnBuscar = document.getElementById("btn-buscar");
    const resultadoBusqueda = document.getElementById("resultado-busqueda");
    const consultorioInfo = document.getElementById("consultorio-info");

    // Función para renderizar la lista de pacientes en el HTML
    function renderizarPacientes() {
        pacientesContenedor.innerHTML = '';
        consultorio1.getPacientes().forEach(paciente => {
            const p = document.createElement("p");
            p.textContent = paciente.toString();
            pacientesContenedor.appendChild(p);
        });
    }
    
    // Función para actualizar la información del consultorio
    function renderizarConsultorioInfo() {
      consultorioInfo.innerHTML = `
        <h2>Datos del Consultorio</h2>
        <p><strong>Nombre:</strong> ${consultorio1.getNombre()}</p>
        <p><strong>Total de Pacientes:</strong> ${consultorio1.getPacientes().length}</p>
      `;
    }

    // Evento para el botón de búsqueda
    btnBuscar.addEventListener("click", () => {
        const nombre = inputBusqueda.value;
        const pacienteEncontrado = consultorio1.getPacientes().find(p => p.getNombre() === nombre);

        resultadoBusqueda.innerHTML = '';
        if (pacienteEncontrado) {
            const p = document.createElement("p");
            p.textContent = pacienteEncontrado.toString();
            resultadoBusqueda.appendChild(p);
        } else {
            const p = document.createElement("p");
            p.textContent = `No se encontró un paciente con el nombre "${nombre}".`;
            resultadoBusqueda.appendChild(p);
        }
    });

    // Llama a las funciones para mostrar la información inicial
    renderizarConsultorioInfo();
    renderizarPacientes();
});